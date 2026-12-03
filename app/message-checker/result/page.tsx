"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DefaultLayout from "@/components/DefaultLayout";
import CopySectionButton from "@/components/ui/CopySectionButton";
import ReportScamButton from "@/components/ReportScamButton";
import AnimatedScoreBar from "@/app/check/components/AnimatedScoreBar";
import WebsiteTrustReportBody from "@/app/check/components/WebsiteTrustReportBody";
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    ExternalLink,
    Eye,
    FileWarning,
    Link2,
    Loader2,
    MessageSquareText,
    Phone,
    ReceiptText,
    ShieldAlert,
    ShieldCheck,
    Tag,
    Users,
} from "lucide-react";

type MessageReport = {
    id?: number;
    scammer_phone_number?: string;
    name?: string;
    review?: string;
    platform?: string;
    message?: string;
    attachment?: string;
    status?: string;
    is_resolved?: boolean;
    slug?: string;
    resolved_at?: string | null;
    created_at?: string;
    updated_at?: string;
    report_type?: string;
    distinct_users?: number;
    seen_count?: number;
    brand?: string;
    offer_type?: string;
    discount_percent?: number | null;
    coupon_code?: string;
};

type DetailRecord = Record<string, string | number | boolean | null | undefined>;

// When the message contains a link, the backend runs the full website trust
// check on it and nests the result here, in the same shape /api/trust-score
// returns and the document checker renders: `data` is the report itself, while
// `slug` and the timestamps are its siblings.
type BusinessTrustResponse = {
    success?: boolean;
    created?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data?: any;
    slug?: string;
    total_count?: number;
    is_sitemap_ready?: boolean;
    created_at?: string;
    updated_at?: string;
    error?: { code?: string; message?: string };
};

type MessageCheckResponse = {
    success?: boolean;
    safe?: boolean;
    url?: string;
    urls?: string[];
    reason?: string;
    message_types?: string[];
    confidence?: number;
    data?: BusinessTrustResponse;
    purchase_info?: DetailRecord & { is_purchase?: boolean };
    order?: DetailRecord;
    promotional_info?: DetailRecord & {
        report_id?: number;
        distinct_users?: number;
        seen_count?: number;
    };
    report?: MessageReport[];
    behavior_updated?: boolean;
    behavior_profile?: DetailRecord | null;
};

type StoredMessageResult = {
    result: MessageCheckResponse;
    input?: {
        message?: string;
        phone_number?: number;
        platform?: string;
    };
};

function titleCase(value: string) {
    return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value: string | number | boolean) {
    if (typeof value === "boolean") return value ? "Yes" : "No";
    return String(value);
}

function availableEntries(record?: DetailRecord, excludedKeys: string[] = []) {
    if (!record) return [];
    return Object.entries(record).filter(([key, value]) => (
        !excludedKeys.includes(key) && value !== null && value !== undefined && value !== ""
    )) as [string, string | number | boolean][];
}

function DetailGrid({ entries }: { entries: [string, string | number | boolean][] }) {
    return (
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map(([key, value]) => (
                <div key={key} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-gray-700 dark:bg-gray-800/60">
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-gray-500">
                        {titleCase(key)}
                    </dt>
                    <dd className="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-gray-200">
                        {formatValue(value)}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

function formatDate(value?: string) {
    if (!value) return "Date unavailable";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    }).format(date);
}

export default function MessageCheckerResultPage() {
    const [stored, setStored] = useState<StoredMessageResult | null>(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            const raw = sessionStorage.getItem("message-check-result");
            if (!raw) {
                setNotFound(true);
                return;
            }

            try {
                const parsed = JSON.parse(raw) as StoredMessageResult | MessageCheckResponse;
                setStored("result" in parsed ? parsed : { result: parsed });
            } catch {
                setNotFound(true);
            }
        }, 0);

        return () => window.clearTimeout(timer);
    }, []);

    if (notFound) {
        return (
            <DefaultLayout>
                <div className="flex min-h-[60vh] items-center justify-center px-4">
                    <div className="w-full max-w-md text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/40">
                            <ShieldAlert className="h-8 w-8 text-amber-600" />
                        </div>
                        <h1 className="text-2xl font-black text-slate-950 dark:text-white">No message analysis found</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                            Run a message check first, then the complete analysis will appear here.
                        </p>
                        <Link href="/#message" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-bold text-white transition hover:bg-violet-700">
                            <ArrowLeft className="h-4 w-4" /> Check a message
                        </Link>
                    </div>
                </div>
            </DefaultLayout>
        );
    }

    if (!stored) {
        return (
            <DefaultLayout>
                <div className="flex min-h-[60vh] items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-violet-600" />
                </div>
            </DefaultLayout>
        );
    }

    const { result, input } = stored;
    const isSafe = result.safe === true;
    const isUnsafe = result.safe === false;
    const confidencePercent = typeof result.confidence === "number"
        ? Math.round(result.confidence <= 1 ? result.confidence * 100 : result.confidence)
        : null;
    const reports = Array.isArray(result.report) ? result.report : [];
    const urls = Array.isArray(result.urls) && result.urls.length > 0
        ? result.urls
        : result.url ? [result.url] : [];
    const purchaseEntries = availableEntries(result.purchase_info, ["is_purchase"]);
    const orderEntries = availableEntries(result.order);
    const promotionEntries = availableEntries(result.promotional_info);
    const behaviorEntries = availableEntries(result.behavior_profile || undefined);
    const linkError = result.data?.success === false ? result.data.error : undefined;

    // The full website trust report for the link found in the message, when the
    // domain check completed. Same shape and same renderer as the document
    // checker, so both surfaces show an identical report.
    const businessResponse = result.data;
    const reportData = businessResponse?.data;
    const reportSlug = businessResponse?.slug;
    const reportDomain =
        reportSlug ||
        reportData?.url_details?.complete_domain ||
        urls[0] ||
        "the linked website";

    const tone = isSafe
        ? {
            icon: ShieldCheck,
            eyebrow: "Likely Safe",
            title: "This Message Appears Safe",
            color: "#10b981",
            colorLight: "#d1fae5",
            barColor: "bg-emerald-500",
            text: "text-emerald-600 dark:text-emerald-400",
            soft: "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30",
        }
        : isUnsafe
            ? {
                icon: ShieldAlert,
                eyebrow: "Scam Signals Detected",
                title: "Treat This Message as Suspicious",
                color: "#ef4444",
                colorLight: "#fee2e2",
                barColor: "bg-red-500",
                text: "text-red-600 dark:text-red-400",
                soft: "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30",
            }
            : {
                icon: AlertTriangle,
                eyebrow: "Manual Review Recommended",
                title: "The Result Is Inconclusive",
                color: "#f59e0b",
                colorLight: "#fef3c7",
                barColor: "bg-amber-500",
                text: "text-amber-600 dark:text-amber-400",
                soft: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30",
            };
    const VerdictIcon = tone.icon;

    const score10 = confidencePercent === null ? 0 : Math.round(confidencePercent / 10);
    const gaugePercent = score10 * 10;

    const verdictCopyText = [
        `Verdict: ${tone.eyebrow}`,
        `Confidence: ${confidencePercent === null ? "N/A" : `${confidencePercent}% (${score10}/10)`}`,
        `Platform: ${input?.platform ? titleCase(input.platform) : "Unknown"}`,
        `Sender: ${input?.phone_number || reports[0]?.scammer_phone_number || "Unknown"}`,
        `Message types: ${(result.message_types || []).map(titleCase).join(", ") || "None detected"}`,
        `Links detected: ${urls.length}`,
        `Community reports: ${reports.length}`,
        `${result.reason || ""}`,
    ].join("\n");

    return (
        <DefaultLayout>
            {/* ═══════════════════════════════════════════════════
                HERO — Distinct trust command panel
            ═══════════════════════════════════════════════════ */}
            <section className="relative overflow-hidden bg-slate-50 dark:bg-gray-950">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent dark:from-gray-900" />
                    <div
                        className="absolute -right-28 top-10 h-72 w-72 rounded-full blur-3xl opacity-30"
                        style={{ backgroundColor: tone.color }}
                    />
                    <div className="absolute left-0 top-0 h-full w-full opacity-[0.38] dark:opacity-[0.18] bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:44px_44px]" />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-50 to-transparent dark:from-gray-950" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <Link href="/#message" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-violet-700 dark:text-gray-400 dark:hover:text-violet-300">
                        <ArrowLeft className="h-4 w-4" /> Check another message
                    </Link>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-10 items-stretch">
                        <div className="rounded-3xl bg-white/90 dark:bg-gray-900/75 border border-white dark:border-gray-800 shadow-xl shadow-slate-200/60 dark:shadow-black/20 p-6 sm:p-8 lg:p-10">
                            <div className="flex flex-wrap items-center gap-3 mb-7">
                                <span
                                    className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em]"
                                    style={{ color: tone.color, backgroundColor: `${tone.colorLight}90` }}
                                >
                                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tone.color }} />
                                    Message safety result
                                </span>
                                {input?.platform && (
                                    <span className="rounded-full bg-slate-100 dark:bg-gray-800 px-3 py-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-gray-400">
                                        {input.platform}
                                    </span>
                                )}
                                <CopySectionButton label="Message safety result" text={verdictCopyText} className="ml-auto" />
                            </div>

                            <p className="mb-3 max-w-full break-words text-sm font-semibold text-slate-500 dark:text-gray-400">
                                {input?.phone_number || reports[0]?.scammer_phone_number || "Unknown sender"}
                            </p>
                            <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05] text-slate-950 dark:text-white">
                                {tone.title}
                            </h1>
                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <span
                                    className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-base sm:text-lg font-extrabold text-white shadow-lg"
                                    style={{ backgroundColor: tone.color, boxShadow: `0 18px 35px ${tone.color}30` }}
                                >
                                    <VerdictIcon className="h-5 w-5" />
                                    {tone.eyebrow}
                                </span>
                                {confidencePercent !== null && (
                                    <span className="text-sm sm:text-base text-slate-600 dark:text-gray-300">
                                        Confidence score: <strong>{score10}/10</strong>
                                    </span>
                                )}
                            </div>

                            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-gray-300">
                                {result.reason || "The message analysis completed successfully."} We checked message content, links, sender history, and community reports before assigning this result.
                            </p>

                            {(result.message_types?.length ?? 0) > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {(result.message_types || []).map((type) => (
                                        <span key={type} className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold capitalize text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                                            <Tag className="h-3.5 w-3.5" /> {titleCase(type)}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <Link
                                    href="/#message"
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-gray-600"
                                >
                                    Check Another Message
                                    <ArrowLeft className="h-4 w-4 rotate-180" />
                                </Link>
                                <ReportScamButton
                                    websiteUrl={input?.phone_number ? String(input.phone_number) : urls[0]}
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-0.5 hover:from-red-600 hover:to-orange-600"
                                >
                                    Report a Scam
                                    <ShieldAlert className="h-4 w-4" />
                                </ReportScamButton>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white p-5 sm:p-6 text-slate-950 shadow-xl shadow-violet-100/80 dark:border-violet-900/50 dark:bg-gray-900">
                            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-violet-200/60 blur-3xl dark:bg-violet-900/30" />
                            <div className="absolute -bottom-24 left-8 h-56 w-56 rounded-full bg-orange-100/80 blur-3xl dark:bg-orange-900/20" />
                            <div className="flex items-center justify-between gap-4 mb-5">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500 dark:text-violet-300">Confidence meter</p>
                                    <p className="mt-1 text-lg font-bold text-slate-950 dark:text-white">Live message risk snapshot</p>
                                </div>
                            </div>

                            <div className="relative grid sm:grid-cols-[180px_1fr] gap-5 items-center">
                                <div className="mx-auto sm:mx-0">
                                    <div
                                        className="relative grid h-44 w-44 place-items-center rounded-full shadow-inner"
                                        style={{ background: `conic-gradient(${tone.color} ${gaugePercent}%, #ede9fe ${gaugePercent}% 100%)` }}
                                    >
                                        <div className="grid h-32 w-32 place-items-center rounded-full bg-white shadow-lg ring-1 ring-violet-100 dark:bg-gray-900 dark:ring-violet-900/50">
                                            <div className="text-center">
                                                <div className="text-5xl font-black tabular-nums text-slate-950 dark:text-white">
                                                    {confidencePercent === null ? "—" : score10}
                                                </div>
                                                <div className="text-sm font-bold text-slate-500 dark:text-gray-400">
                                                    {confidencePercent === null ? "no data" : "out of 10"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="rounded-2xl border border-violet-100 bg-white/85 p-4 shadow-sm dark:border-violet-900/50 dark:bg-gray-800/70">
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <span className="text-sm font-semibold text-slate-600 dark:text-gray-300">Overall confidence</span>
                                            <span className="text-sm font-black text-slate-950 dark:text-white">
                                                {confidencePercent === null ? "N/A" : `${confidencePercent}%`}
                                            </span>
                                        </div>
                                        <AnimatedScoreBar percent={confidencePercent ?? 0} barColorClass={tone.barColor} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4 dark:border-violet-900/50 dark:bg-violet-950/30">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-violet-500 dark:text-violet-300">Verdict</p>
                                            <p className={`mt-2 text-lg font-black ${tone.text}`}>
                                                {isSafe ? "Safe" : isUnsafe ? "Unsafe" : "Review"}
                                            </p>
                                        </div>
                                        <div className="rounded-2xl border border-orange-100 bg-orange-50/70 p-4 dark:border-orange-900/50 dark:bg-orange-950/30">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-orange-500 dark:text-orange-300">Community Reports</p>
                                            <p className={`mt-2 text-lg font-black ${reports.length > 0 ? "text-red-600 dark:text-red-300" : "text-emerald-600 dark:text-emerald-300"}`}>
                                                {reports.length > 0 ? reports.length : "None"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative mt-5 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-orange-50 p-4 dark:border-violet-900/50 dark:from-violet-950/30 dark:via-gray-900 dark:to-orange-950/20">
                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-violet-500 dark:text-violet-300">Primary checks</p>
                                <div className="grid grid-cols-3 gap-3 text-center">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-gray-400">Message Type</p>
                                        <p className="mt-1 break-words text-sm font-bold text-slate-950 dark:text-white">
                                            {result.message_types?.[0] ? titleCase(result.message_types[0]) : "General"}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-gray-400">Platform</p>
                                        <p className="mt-1 break-words text-sm font-bold text-slate-950 dark:text-white">
                                            {input?.platform ? titleCase(input.platform) : "Unknown"}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-gray-400">Links Found</p>
                                        <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">{urls.length}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                EVIDENCE STRIP
            ═══════════════════════════════════════════════════ */}
            <section className="bg-slate-50 dark:bg-gray-950 pb-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-gray-800/60">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500">Verdict</p>
                            <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">{tone.eyebrow}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-gray-800/60">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500">Confidence Basis</p>
                            <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">
                                {(result.message_types?.length ?? 0) > 0 ? `${result.message_types!.length} signal(s)` : "Automated scan"}
                            </p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-gray-800/60">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500">Checked</p>
                            <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">Just now</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-gray-800/60">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500">Next Step</p>
                            <Link href="/#message" className="mt-2 inline-flex items-center gap-2 text-lg font-black text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">
                                Check another message
                                <ArrowLeft className="h-4 w-4 rotate-180" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                REPORT BODY
            ═══════════════════════════════════════════════════ */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
                {linkError && (
                    <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
                        <FileWarning className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                            <h2 className="font-extrabold text-amber-900 dark:text-amber-200">A detected link could not be verified</h2>
                            <p className="mt-1 text-sm leading-6 text-amber-800 dark:text-amber-300">
                                {linkError.message || "The domain trust check did not complete."} This does not override the message verdict; avoid opening the link until you verify it independently.
                            </p>
                            {linkError.code && <p className="mt-2 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">{linkError.code}</p>}
                        </div>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-2">
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                                <MessageSquareText className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-black text-slate-950 dark:text-white">Message analyzed</h2>
                                <p className="text-xs text-slate-500 dark:text-gray-400">Submitted message details</p>
                            </div>
                        </div>
                        <blockquote className="mt-5 rounded-xl border-l-4 border-violet-500 bg-violet-50 p-4 text-sm leading-6 text-slate-700 dark:bg-violet-950/30 dark:text-gray-300">
                            {input?.message || reports.find((report) => report.message)?.message || "Message text unavailable"}
                        </blockquote>
                        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-gray-400">
                            <span className="inline-flex items-center gap-1.5"><Phone className="h-4 w-4" /> {input?.phone_number || reports[0]?.scammer_phone_number || "No sender number supplied"}</span>
                            {input?.platform && <span className="font-bold uppercase">{input.platform}</span>}
                        </div>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                                <Link2 className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-black text-slate-950 dark:text-white">Detected links</h2>
                                <p className="text-xs text-slate-500 dark:text-gray-400">Links extracted from the message</p>
                            </div>
                        </div>
                        {urls.length > 0 ? (
                            <div className="mt-5 space-y-3">
                                {urls.map((url, index) => (
                                    <div key={`${url}-${index}`} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-gray-700 dark:bg-gray-800/60">
                                        <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                        <span className="min-w-0 break-all text-sm font-semibold text-slate-700 dark:text-gray-300">{url}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="mt-5 text-sm text-slate-500 dark:text-gray-400">No links were detected in this message.</p>
                        )}
                    </section>
                </div>

                {(promotionEntries.length > 0 || result.purchase_info || orderEntries.length > 0) && (
                    <div className="grid gap-6">
                        {promotionEntries.length > 0 && (
                            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="mb-5 flex items-center gap-3">
                                    <Tag className="h-5 w-5 text-violet-600" />
                                    <h2 className="text-lg font-black text-slate-950 dark:text-white">Promotional information</h2>
                                </div>
                                <DetailGrid entries={promotionEntries} />
                            </section>
                        )}

                        {result.purchase_info && (
                            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="mb-5 flex items-center gap-3">
                                    <ReceiptText className="h-5 w-5 text-violet-600" />
                                    <h2 className="text-lg font-black text-slate-950 dark:text-white">Purchase analysis</h2>
                                </div>
                                {result.purchase_info.is_purchase ? (
                                    <DetailGrid entries={purchaseEntries} />
                                ) : (
                                    <p className="text-sm text-slate-600 dark:text-gray-400">No confirmed purchase information was identified in this message.</p>
                                )}
                            </section>
                        )}

                        {orderEntries.length > 0 && (
                            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <h2 className="mb-5 text-lg font-black text-slate-950 dark:text-white">Order details</h2>
                                <DetailGrid entries={orderEntries} />
                            </section>
                        )}
                    </div>
                )}

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-950 dark:text-white">Related community reports</h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">Reports associated with this sender or message.</p>
                        </div>
                        {reports.length > 0 && <span className="text-sm font-bold text-violet-600 dark:text-violet-400">{reports.length} found</span>}
                    </div>

                    {reports.length > 0 ? (
                        <div className="mt-5 space-y-4">
                            {reports.map((report, index) => (
                                <article key={report.id ?? index} className="rounded-2xl border border-slate-200 p-5 dark:border-gray-700">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-extrabold text-slate-900 dark:text-white">{report.name || "Community report"}</h3>
                                                <span className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase ${report.status === "approved" || report.report_type === "scam" ? "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300" : "bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"}`}>
                                                    {titleCase(report.status || report.report_type || "reported")}
                                                </span>
                                                {report.is_resolved && <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-black uppercase text-emerald-700">Resolved</span>}
                                            </div>
                                            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-300">{report.review || report.message || "No report description supplied."}</p>
                                        </div>
                                        <p className="shrink-0 text-xs text-slate-400">{formatDate(report.created_at)}</p>
                                    </div>
                                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500 dark:border-gray-800 dark:text-gray-400">
                                        {report.scammer_phone_number && <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />{report.scammer_phone_number}</span>}
                                        {report.platform && <span className="uppercase">{report.platform}</span>}
                                        {report.distinct_users != null && <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{report.distinct_users} user(s)</span>}
                                        {report.seen_count != null && <span className="inline-flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" />Seen {report.seen_count} time(s)</span>}
                                        {report.attachment && (
                                            <a href={report.attachment} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-violet-600 hover:underline dark:text-violet-400">
                                                <ExternalLink className="h-3.5 w-3.5" /> View attachment
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-5 rounded-xl bg-slate-50 p-5 text-sm text-slate-600 dark:bg-gray-800/60 dark:text-gray-400">
                            No related community reports were returned for this message.
                        </div>
                    )}
                </section>

                {(result.behavior_updated || behaviorEntries.length > 0) && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <h2 className="mb-5 text-lg font-black text-slate-950 dark:text-white">Sender behavior profile</h2>
                        {behaviorEntries.length > 0 ? <DetailGrid entries={behaviorEntries} /> : <p className="text-sm text-slate-600 dark:text-gray-400">The sender behavior profile was updated.</p>}
                    </section>
                )}

                <div className={`rounded-2xl border p-5 ${tone.soft}`}>
                    <div className="flex gap-3">
                        <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${tone.text}`} />
                        <p className="text-sm leading-6 text-slate-700 dark:text-gray-300">
                            Automated checks are guidance, not a guarantee. Do not share OTPs, passwords, card details, or send money solely because a message looks legitimate. Verify unexpected requests through the organization&apos;s official website or app.
                        </p>
                    </div>
                </div>
            </div>

            {/* Full website trust report for the link found in the message, when detected */}
            {reportData && (
                <>
                    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
                        <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900 dark:bg-violet-950/30">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
                                <Link2 className="h-4 w-4" />Link found in this message
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-gray-300">
                                This message contained a link to{" "}
                                <span className="font-semibold text-slate-900 dark:text-white">{reportDomain}</span>. The full
                                website trust report for that domain is below. A safe looking message can still carry a risky
                                link, so read both verdicts before you open it.
                            </p>
                        </div>
                    </div>
                    <WebsiteTrustReportBody
                        reportData={reportData}
                        domain={reportDomain}
                        slug={reportSlug}
                        createdAt={businessResponse?.created_at}
                        updatedAt={businessResponse?.updated_at}
                        totalCount={businessResponse?.total_count}
                        registeredBusiness={reportData?.registered_business}
                        analyzedUrl={urls[0] || reportSlug}
                        pageTitle={`Is ${reportDomain} Safe? Website Review, Trust Score & Scam Check | RakshaAI`}
                    />
                </>
            )}
        </DefaultLayout>
    );
}
