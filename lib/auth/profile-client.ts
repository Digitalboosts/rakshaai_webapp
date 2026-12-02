// Client-side cache for the logged-in user's profile.
//
// The Navbar is rendered inside DefaultLayout/LocalizedLayout, which every page
// renders itself, so it remounts on each client-side navigation. Without this
// cache every navigation hit /api/user-auth/profile -> backend auth/user/profile/.
//
// Only a successful profile is cached. "Not logged in" is never cached, so a
// login (in this tab or another) shows up on the very next navigation, exactly
// as before. Logged-out requests are already cheap: the route returns 401
// without calling the backend when there is no user_token cookie.

const PROFILE_TTL_MS = 60_000;

let cachedProfile: { value: unknown; at: number } | null = null;
let inFlight: Promise<unknown | null> | null = null;

export function fetchUserProfile<T = unknown>(): Promise<T | null> {
    if (cachedProfile && Date.now() - cachedProfile.at < PROFILE_TTL_MS) {
        return Promise.resolve(cachedProfile.value as T);
    }
    // Concurrent mounts (e.g. two layouts) share one request.
    if (inFlight) return inFlight as Promise<T | null>;

    inFlight = fetch("/api/user-auth/profile", { cache: "no-store" })
        .then(async (response) => (response.ok ? response.json() : null))
        .then((data) => {
            const profile = data?.profile ?? null;
            cachedProfile = profile ? { value: profile, at: Date.now() } : null;
            return profile;
        })
        .catch(() => {
            cachedProfile = null;
            return null;
        })
        .finally(() => {
            inFlight = null;
        });

    return inFlight as Promise<T | null>;
}

/** Call after login, registration or logout so the next read refetches. */
export function clearUserProfileCache() {
    cachedProfile = null;
    inFlight = null;
}
