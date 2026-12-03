"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DefaultLayout from "@/components/DefaultLayout";
import CopySectionButton from "@/components/ui/CopySectionButton";
import ReportScamButton from "@/components/ReportScamButton";
import {
    AlertTriangle,
    ArrowLeft,
    Building2,
    FileSearch,
    Hash,
    IndianRupee,
    Landmark,
    Loader2,
    ShieldAlert,
    ShieldCheck,
    UserCheck,
} from "lucide-react";

type BankAccountVerification = {
    checked?: boolean;
    verified?: boolean;
    account_number?: string;
    ifsc?: string;
    name_at_bank?: string;
    business_name_provided?: string;
    name_match?: boolean | null;
    summary?: string;
};

type BankCheckResponse = {
    found?: boolean;
    upi_id?: string;
    slug?: string;
    detected_type?: string;
    bank_account_verification?: BankAccountVerification | null;
};

type StoredBankResult = {
    result: BankCheckResponse;
    input?: {
        upi_id?: string;
        account_number?: string;
        ifsc?: string;
        business_name?: string;
    };
};

/**
 * The report route differs by what the backend detected, mirroring the redirect
 * table in UrlInput so a reported UPI ID still links through to its full page.
 */
function reportHref(result: BankCheckResponse) {
    if (!result.slug) return null;
    if (result.detected_type === "phone") return `/phone-number-validator/${result.slug}`;
    if (result.detected_type === "upi") return `/upi-id-checker/${result.slug}`;
    return `/check/${result.slug}`;
}

function DetailTile({ icon: Icon, label, value, tone }: {
    icon: typeof Landmark;
    label: string;
    value: string;
    tone?: "positive" | "negative";
}) {
    const valueTone = tone === "positive"
        ? "text-emerald-600 dark:text-emerald-400"
        : tone === "negative"
            ? "text-red-600 dark:text-red-400"
            : "text-slate-800 dark:text-gray-200";

    return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-gray-700 dark:bg-gray-800/60">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-gray-500">
                <Icon className="h-3.5 w-3.5" />{label}
            </dt>
            <dd className={`mt-1 break-words text-sm font-semibold ${valueTone}`}>{value}</dd>
        </div>
    );
}

export default function VerifyPaymentResultPage() {
    const [stored, setStored] = useState<StoredBankResult | null>(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            const raw = sessionStorage.getItem("bank-account-check-result");
            if (!raw) {
                setNotFound(true);
                return;
            }

            try {
                const parsed = JSON.parse(raw) as StoredBankResult | BankCheckResponse;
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
                        <h1 className="text-2xl font-black text-slate-950 dark:text-white">No payment check found</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                            Run a bank account verification first, then the complete result will appear here.
                        </p>
                        <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-bold text-white transition hover:bg-violet-700">
                            <ArrowLeft className="h-4 w-4" /> Verify a payment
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
    const verification = result.bank_account_verification || null;
    const upiId = result.upi_id || input?.upi_id || "";
    const href = reportHref(result);
    const isReported = Boolean(result.slug) || result.found === true;

    // Three states worth distinguishing. A verified account whose name does not
    // match the business name the user typed is the dangerous middle case: the
    // account is real, but it does not belong to who they think it does.
    const verified = verification?.verified === true;
    const nameMismatch = verified && verification?.name_match === false;

    const tone = !verification
        ? {
            icon: AlertTriangle,
            eyebrow: "Not Verified",
            title: "We could not verify this bank account",
            color: "#f59e0b",
            soft: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30",
            text: "text-amber-600 dark:text-amber-400",
            chip: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
        }
        : nameMismatch
            ? {
                icon: ShieldAlert,
                eyebrow: "Name Mismatch",
                title: "This account exists, but the name does not match",
                color: "#ef4444",
                soft: "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30",
                text: "text-red-600 dark:text-red-400",
                chip: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
            }
            : verified
                ? {
                    icon: ShieldCheck,
                    eyebrow: "Bank Account Verified",
                    title: "This bank account is real and correctly linked",
                    color: "#10b981",
                    soft: "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30",
                    text: "text-emerald-600 dark:text-emerald-400",
                    chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
                }
                : {
                    icon: AlertTriangle,
                    eyebrow: "Could Not Be Verified",
                    title: "This bank account could not be verified",
                    color: "#f59e0b",
                    soft: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30",
                    text: "text-amber-600 dark:text-amber-400",
                    chip: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
                };
    const VerdictIcon = tone.icon;

    const accountNumber = verification?.account_number || input?.account_number || "";
    const ifsc = verification?.ifsc || input?.ifsc || "";
    const nameAtBank = verification?.name_at_bank || "";
    const businessNameProvided = verification?.business_name_provided || input?.business_name || "";

    const copyText = [
        `Verdict: ${tone.eyebrow}`,
        `UPI ID: ${upiId || "Not provided"}`,
        `Account number: ${accountNumber || "Not available"}`,
        `IFSC: ${ifsc || "Not available"}`,
        `Name at bank: ${nameAtBank || "Not available"}`,
        `Business name provided: ${businessNameProvided || "Not provided"}`,
        `Name match: ${verification?.name_match == null ? "Not checked" : verification.name_match ? "Yes" : "No"}`,
        `Scam reports: ${isReported ? "Reported in our database" : "No reports found"}`,
        verification?.summary || "",
    ].filter(Boolean).join("\n");

    return (
        <DefaultLayout>
            <section className="relative overflow-hidden bg-slate-50 dark:bg-gray-950">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent dark:from-gray-900" />
                    <div className="absolute -right-28 top-10 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundColor: tone.color }} />
                    <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.38] dark:opacity-[0.18]" />
                </div>

                <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-800 dark:text-gray-400 dark:hover:text-white">
                        <ArrowLeft className="h-4 w-4" /> Verify another payment
                    </Link>

                    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-gray-700 dark:bg-gray-900 dark:shadow-none sm:p-8">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: `${tone.color}1a` }}>
                                <VerdictIcon className="h-8 w-8" style={{ color: tone.color }} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${tone.chip}`}>
                                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tone.color }} />
                                    {tone.eyebrow}
                                </span>
                                <h1 className="mt-3 text-2xl font-black leading-tight text-slate-950 dark:text-white sm:text-3xl">
                                    {tone.title}
                                </h1>
                                {upiId && (
                                    <p className="mt-2 break-all text-sm text-slate-600 dark:text-gray-400">
                                        Checked for <span className="font-semibold text-slate-900 dark:text-white">{upiId}</span>
                                    </p>
                                )}
                            </div>

                            <CopySectionButton text={copyText} label="Verification Result" className="flex-shrink-0" />
                        </div>

                        {verification?.summary && (
                            <div className={`mt-6 rounded-2xl border p-5 ${tone.soft}`}>
                                <p className="text-sm leading-relaxed text-slate-700 dark:text-gray-300">
                                    {verification.summary}
                                </p>
                            </div>
                        )}

                        {nameMismatch && (
                            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-red-600 dark:text-red-400">
                                    <ShieldAlert className="h-4 w-4" />Do not pay yet
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-gray-300">
                                    The account is real, but the name registered at the bank is not the name you were given.
                                    That is the standard shape of a mule account. Confirm the account details with the business
                                    on a phone number you already had, not one from the message asking you to pay.
                                </p>
                            </div>
                        )}

                        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {accountNumber && <DetailTile icon={Landmark} label="Account Number" value={accountNumber} />}
                            {ifsc && <DetailTile icon={Hash} label="IFSC" value={ifsc} />}
                            {nameAtBank && <DetailTile icon={Building2} label="Name at Bank" value={nameAtBank} />}
                            {businessNameProvided && <DetailTile icon={UserCheck} label="Business Name Provided" value={businessNameProvided} />}
                            {verification?.name_match != null && (
                                <DetailTile
                                    icon={UserCheck}
                                    label="Name Match"
                                    value={verification.name_match ? "Yes" : "No"}
                                    tone={verification.name_match ? "positive" : "negative"}
                                />
                            )}
                            {upiId && <DetailTile icon={IndianRupee} label="UPI ID" value={upiId} />}
                        </dl>

                        <div className={`mt-6 rounded-2xl border p-5 ${isReported
                            ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30"
                            : "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"}`}>
                            <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wide ${isReported
                                ? "text-red-600 dark:text-red-400"
                                : "text-emerald-600 dark:text-emerald-400"}`}>
                                {isReported ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                                {isReported ? "Scam reports found" : "No scam reports found"}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-gray-300">
                                {isReported
                                    ? "This payment ID has been reported in our database. Open the full report before you send any money."
                                    : "No one has reported this payment ID to us. That is a good sign, but it is not a guarantee, because a brand new fraud account has no reports yet either."}
                            </p>
                            {href && (
                                <Link href={href} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700">
                                    <FileSearch className="h-4 w-4" /> Open the full report
                                </Link>
                            )}
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href="/" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-700">
                                Verify another payment
                            </Link>
                            <ReportScamButton
                                websiteUrl={upiId}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                Report this account
                            </ReportScamButton>
                        </div>

                        <p className="mt-6 text-xs leading-relaxed text-slate-400 dark:text-gray-500">
                            Bank account verification confirms that an account exists and returns the name registered against it.
                            It is not a judgement about the business behind that account. Always confirm large payments through a
                            channel you chose yourself.
                        </p>
                    </div>
                </div>
            </section>
        </DefaultLayout>
    );
}
