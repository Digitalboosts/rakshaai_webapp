// Client-side cache for the logged-in user's profile (used by the Navbar).
//
// Why: the Navbar remounts on every navigation and on every page reload, and
// each time it used to call /api/user-auth/profile -> Python backend
// auth/user/profile/ (5–10s on a cold start). The Navbar only needs the name
// and email, so we fetch them once and keep them:
//   • in memory  -> client-side navigations
//   • in sessionStorage (this tab only) -> page reloads
//
// The cached profile is dropped when ANY of these happens:
//   • the session token expires (expiry comes from /api/user-auth/profile)
//   • PROFILE_TTL_MS passes (picks up backend-side changes, e.g. name edits)
//   • login / register / logout / a scan returns 401 (clearUserProfileCache)
//   • login or logout happens in another tab (BroadcastChannel)
//
// "Not logged in" is never cached, so a fresh login always shows up.
// Logged-out checks are cheap anyway: the route returns 401 without calling
// the backend when there is no user_token cookie.

const PROFILE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const STORAGE_KEY = "rakshaai:user-profile";
const CHANNEL_NAME = "rakshaai-auth";

// Only what the Navbar displays — nothing else is written to browser storage.
export type CachedUserProfile = {
    full_name?: string;
    name?: string;
    email?: string;
};

type CacheEntry = {
    profile: CachedUserProfile;
    /** Epoch ms after which this entry must not be used. */
    validUntil: number;
};

let memoryEntry: CacheEntry | null = null;
let inFlight: Promise<CachedUserProfile | null> | null = null;

function pickDisplayFields(profile: Record<string, unknown>): CachedUserProfile {
    const str = (v: unknown) => (typeof v === "string" ? v : undefined);
    return { full_name: str(profile.full_name), name: str(profile.name), email: str(profile.email) };
}

function isFresh(entry: CacheEntry | null): entry is CacheEntry {
    return !!entry && entry.validUntil > Date.now();
}

function readStorage(): CacheEntry | null {
    try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const entry = JSON.parse(raw) as CacheEntry;
        if (typeof entry?.validUntil !== "number" || !entry.profile) return null;
        return entry;
    } catch {
        return null; // storage disabled (e.g. some private modes) or bad JSON
    }
}

function writeStorage(entry: CacheEntry | null) {
    try {
        if (entry) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
        else window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
        // ignore — memory cache still works
    }
}

function dropCache() {
    memoryEntry = null;
    inFlight = null;
    writeStorage(null);
}

export function fetchUserProfile(): Promise<CachedUserProfile | null> {
    if (isFresh(memoryEntry)) return Promise.resolve(memoryEntry.profile);

    const stored = readStorage();
    if (isFresh(stored)) {
        memoryEntry = stored;
        return Promise.resolve(stored.profile);
    }
    if (stored) writeStorage(null); // expired

    // Concurrent mounts (e.g. two layouts) share one request.
    if (inFlight) return inFlight;

    inFlight = fetch("/api/user-auth/profile", { cache: "no-store" })
        .then(async (response) => (response.ok ? response.json() : null))
        .then((data) => {
            const raw = data?.profile;
            if (!raw || typeof raw !== "object") {
                dropCache();
                return null;
            }
            const profile = pickDisplayFields(raw as Record<string, unknown>);
            const tokenExpiresAt = typeof data?.token_expires_at === "number" ? data.token_expires_at : Infinity;
            const entry: CacheEntry = {
                profile,
                validUntil: Math.min(Date.now() + PROFILE_TTL_MS, tokenExpiresAt),
            };
            memoryEntry = entry;
            writeStorage(entry);
            return profile;
        })
        .catch(() => {
            dropCache();
            return null;
        })
        .finally(() => {
            inFlight = null;
        });

    return inFlight;
}

function getChannel(): BroadcastChannel | null {
    if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") return null;
    try {
        return new BroadcastChannel(CHANNEL_NAME);
    } catch {
        return null;
    }
}

/**
 * Call after login, registration, logout, or when an API says the session is
 * invalid. Clears this tab's cache and tells other open tabs to refresh theirs.
 */
export function clearUserProfileCache() {
    dropCache();
    const channel = getChannel();
    if (channel) {
        channel.postMessage("auth-changed");
        channel.close();
    }
}

/**
 * Runs `onChange` when login/logout happens in another tab (after this tab's
 * cache has been cleared). Returns an unsubscribe function.
 */
export function subscribeToAuthChanges(onChange: () => void): () => void {
    const channel = getChannel();
    if (!channel) return () => {};
    channel.onmessage = () => {
        dropCache();
        onChange();
    };
    return () => channel.close();
}
