"use client";

import { useEffect, useState } from "react";
import {
    History,
    Shield,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Trash2,
    ExternalLink,
    Calendar,
    TrendingUp,
    Search,
    BarChart3,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserDashboardNavigation } from "@/components/UserDashboardNavigation";

interface HistoryEntry {
    url: string;
    score: number;
    timestamp: number;
    trustLevel?: string;
    slug?: string;
}

export default function HistoryPage() {
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [filter, setFilter] = useState<"all" | "trusted" | "caution" | "risky">("all");
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    const loadHistory = () => {
        if (typeof window !== "undefined") {
            const savedHistory = localStorage.getItem("scam-detector-history");
            if (savedHistory) {
                setHistory(JSON.parse(savedHistory));
            }
        }
    };

    useEffect(() => {
        const initialLoadFrame = window.requestAnimationFrame(loadHistory);

        // Listen for storage changes (from other tabs)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "scam-detector-history") {
                loadHistory();
            }
        };

        // Listen for custom history update events (from same tab)
        const handleHistoryUpdate = () => {
            loadHistory();
        };

        window.addEventListener("storage", handleStorageChange);
        window.addEventListener("historyUpdated", handleHistoryUpdate);

        return () => {
            window.cancelAnimationFrame(initialLoadFrame);
            window.removeEventListener("storage", handleStorageChange);
            window.removeEventListener("historyUpdated", handleHistoryUpdate);
        };
    }, []);

    const clearHistory = () => {
        if (confirm("Are you sure you want to clear all history?")) {
            if (typeof window !== "undefined") {
                localStorage.removeItem("scam-detector-history");
                setHistory([]);
            }
        }
    };

    const deleteEntry = (timestamp: number) => {
        if (typeof window !== "undefined") {
            const updatedHistory = history.filter((entry) => entry.timestamp !== timestamp);
            localStorage.setItem("scam-detector-history", JSON.stringify(updatedHistory));
            setHistory(updatedHistory);
        }
    };

    const viewResult = (entry: HistoryEntry) => {
        if (entry.slug) {
            router.push(`/check/${entry.slug}`);
        }
    };

    const getTrustBadge = (score: number) => {
        if (score >= 8) {
            return {
                icon: CheckCircle,
                text: "Trusted",
                level: "trusted",
                color: "text-green-600 dark:text-green-400",
                bgColor: "bg-green-50 dark:bg-green-900/20",
                borderColor: "border-green-200 dark:border-green-800",
            };
        } else if (score >= 5) {
            return {
                icon: AlertTriangle,
                text: "Caution",
                level: "caution",
                color: "text-yellow-600 dark:text-yellow-400",
                bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
                borderColor: "border-yellow-200 dark:border-yellow-800",
            };
        } else {
            return {
                icon: XCircle,
                text: "Risky",
                level: "risky",
                color: "text-red-600 dark:text-red-400",
                bgColor: "bg-red-50 dark:bg-red-900/20",
                borderColor: "border-red-200 dark:border-red-800",
            };
        }
    };

    const formatTimestamp = (timestamp: number) => {
        return new Date(timestamp).toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatUrl = (url: string) => {
        try {
            const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`);
            return urlObj.hostname;
        } catch {
            return url;
        }
    };

    const filteredHistory = history.filter((entry) => {
        const badge = getTrustBadge(entry.score);
        const matchesFilter = filter === "all" || badge.level === filter;
        const matchesSearch = entry.url.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const stats = {
        total: history.length,
        trusted: history.filter((e) => e.score >= 8).length,
        caution: history.filter((e) => e.score >= 5 && e.score < 8).length,
        risky: history.filter((e) => e.score < 5).length,
        avgScore: history.length > 0 ? Math.round(history.reduce((acc, e) => acc + (e.score || 0), 0) / history.length) : 0,
    };

    const statCards = [
        { label: "Total checks", value: stats.total, icon: BarChart3, tone: "bg-violet-100 text-violet-600 dark:bg-violet-950" },
        { label: "Trusted", value: stats.trusted, icon: CheckCircle, tone: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950" },
        { label: "Caution", value: stats.caution, icon: AlertTriangle, tone: "bg-amber-100 text-amber-600 dark:bg-amber-950" },
        { label: "Risky", value: stats.risky, icon: XCircle, tone: "bg-red-100 text-red-600 dark:bg-red-950" },
        { label: "Average score", value: `${stats.avgScore}/10`, icon: TrendingUp, tone: "bg-blue-100 text-blue-600 dark:bg-blue-950" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            <UserDashboardNavigation currentPage="history" />
            <main className="min-h-[calc(100vh-4rem)] dark:bg-slate-900 md:ml-60">
                <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200 dark:shadow-none">
                                <History className="h-6 w-6" />
                            </span>
                            <div>
                                <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Check History</h1>
                                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">Your previous website security checks in one place.</p>
                            </div>
                        </div>
                        {history.length > 0 && (
                            <button onClick={clearHistory} className="inline-flex items-center gap-2 self-start rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-600 shadow-sm transition hover:bg-red-50 dark:border-red-900 dark:bg-slate-950 dark:text-red-400">
                                <Trash2 className="h-4 w-4" /> Clear history
                            </button>
                        )}
                    </div>

                    <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5" aria-label="History summary">
                        {statCards.map(({ label, value, icon: Icon, tone }) => (
                            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.55)] dark:border-slate-800 dark:bg-slate-950">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                                        <p className="mt-2 text-2xl font-black text-slate-950 dark:text-white">{value}</p>
                                    </div>
                                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                                </div>
                            </div>
                        ))}
                    </section>

                    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.55)] dark:border-slate-800 dark:bg-slate-950">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input type="search" placeholder="Search by website URL" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-violet-950" />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {(["all", "trusted", "caution", "risky"] as const).map((option) => (
                                    <button key={option} onClick={() => setFilter(option)} className={`rounded-lg px-3.5 py-2 text-xs font-bold capitalize transition ${filter === option ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{option}</button>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] dark:border-slate-800 dark:bg-slate-950">
                        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
                            <h2 className="font-extrabold text-slate-950 dark:text-white">Recent checks</h2>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Newest checks appear first.</p>
                        </div>
                        {filteredHistory.length === 0 ? (
                            <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
                                <History className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                                <h3 className="mt-4 font-extrabold text-slate-950 dark:text-white">{history.length === 0 ? "No check history yet" : "No matching checks"}</h3>
                                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{history.length === 0 ? "Your analyzed websites will appear here." : "Try a different search or filter."}</p>
                                {history.length === 0 && <Link href="/" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-700"><Shield className="h-4 w-4" /> Check a website</Link>}
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {filteredHistory.map((entry) => {
                                    const badge = getTrustBadge(entry.score);
                                    const BadgeIcon = badge.icon;
                                    return (
                                        <div key={entry.timestamp} className="grid gap-4 px-5 py-4 transition hover:bg-slate-50/70 dark:hover:bg-slate-900/60 sm:px-6 lg:grid-cols-[minmax(0,1.7fr)_140px_100px_220px_90px] lg:items-center">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${badge.bgColor}`}><Shield className={`h-5 w-5 ${badge.color}`} /></span>
                                                <div className="min-w-0"><p className="truncate font-bold text-slate-950 dark:text-white">{formatUrl(entry.url)}</p><p className="mt-0.5 truncate text-xs text-slate-500">{entry.url}</p></div>
                                            </div>
                                            <div><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${badge.bgColor} ${badge.color}`}><BadgeIcon className="h-3.5 w-3.5" />{badge.text}</span></div>
                                            <div className="inline-flex items-center gap-1.5 text-sm font-black text-slate-800 dark:text-slate-200"><TrendingUp className="h-4 w-4 text-slate-400" />{entry.score}/10</div>
                                            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"><Calendar className="h-4 w-4" />{formatTimestamp(entry.timestamp)}</div>
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => viewResult(entry)} className="rounded-lg bg-violet-50 p-2 text-violet-600 hover:bg-violet-100 dark:bg-violet-950/40 dark:text-violet-300" aria-label="View check"><ExternalLink className="h-4 w-4" /></button>
                                                <button onClick={() => deleteEntry(entry.timestamp)} className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-300" aria-label="Delete check"><Trash2 className="h-4 w-4" /></button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}
