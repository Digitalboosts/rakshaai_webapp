"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    CreditCard,
    History,
    LogOut,
    UserRound,
} from "lucide-react";
import { clearUserProfileCache, fetchUserProfile, type CachedUserProfile } from "@/lib/auth/profile-client";

const navigation = [
    { label: "Check History", href: "/history", icon: History },
    { label: "My Payments", href: "/payments", icon: CreditCard },
] as const;

export function UserDashboardNavigation({ currentPage }: { currentPage: "payments" | "history" }) {
    const router = useRouter();
    const [profile, setProfile] = useState<CachedUserProfile | null>(null);

    // Shared cache with the Navbar (lib/auth/profile-client) so opening
    // /history or /payments doesn't call the backend profile API again.
    useEffect(() => {
        let active = true;
        fetchUserProfile().then((data) => { if (active) setProfile(data); });
        return () => { active = false; };
    }, []);

    const displayName = profile?.full_name || profile?.name || profile?.email || "RakshaAI User";

    const logout = async () => {
        await fetch("/api/user-auth/logout", { method: "POST" }).catch(() => undefined);
        clearUserProfileCache();
        router.replace("/login");
    };

    return (
        <>
            <header className="sticky inset-x-0 top-0 z-40 h-16 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <div className="flex h-full items-center justify-between px-4 sm:px-6">
                    <Link href="/" className="flex items-center gap-2.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 dark:bg-violet-950/50">
                            <Image src="/rakshaai-logo.svg" alt="RakshaAI" width={32} height={32} />
                        </span>
                        <span className="leading-tight">
                            <span className="block text-base font-black text-slate-950 dark:text-white">RakshaAI</span>
                            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">My Account</span>
                        </span>
                    </Link>

                    <div className="hidden rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-300 md:block">
                        {currentPage === "payments" ? "Payments" : "History"}
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="hidden items-center gap-2 sm:flex">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                                <UserRound className="h-4 w-4" />
                            </span>
                            <span className="max-w-44 truncate text-sm font-bold text-slate-700 dark:text-slate-200">{displayName}</span>
                        </div>
                        <button
                            type="button"
                            onClick={logout}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30 sm:text-sm"
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <aside className="fixed bottom-0 left-0 top-16 z-30 hidden w-60 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:flex md:flex-col">
                <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Account navigation">
                    <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Account</p>
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = item.href === `/${currentPage}`;
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${active
                                    ? "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
                                }`}
                            >
                                <Icon className={`h-4 w-4 ${active ? "text-violet-600" : "text-slate-400"}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            <nav className="sticky top-16 z-30 flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-950 md:hidden" aria-label="Mobile account navigation">
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const active = item.href === `/${currentPage}`;
                    return (
                        <Link key={item.label} href={item.href} className={`flex flex-shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${active ? "bg-violet-600 text-white" : "text-slate-600 dark:text-slate-300"}`}>
                            <Icon className="h-3.5 w-3.5" />{item.label}
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
