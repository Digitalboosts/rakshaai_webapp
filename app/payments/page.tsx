"use client";

import { UserDashboardNavigation } from "@/components/UserDashboardNavigation";
import {
    AlertCircle,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    CircleDollarSign,
    Clock3,
    CreditCard,
    ExternalLink,
    FileText,
    Loader2,
    RefreshCw,
    ShieldCheck,
    XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

type PaymentBreakdown = {
    base_amount?: number;
    gst_percentage?: number;
    gst_amount?: number;
    total_amount?: number;
};

type PaymentTransaction = {
    transaction_id: number;
    order_id: string;
    payment_id: string;
    payment_url: string;
    receipt: string;
    status: string;
    method: string;
    currency: string;
    amount_paise: number;
    breakdown?: PaymentBreakdown;
    is_used: boolean;
    used_at: string | null;
    used_for: string;
    used_reference: string;
    invoice_number: string;
    invoice_email_sent: boolean;
    error_code: string;
    error_description: string;
    created_at: string;
    paid_at: string | null;
};

type TransactionsResponse = {
    success: boolean;
    count: number;
    page: number;
    page_size: number;
    total_pages: number;
    checks_remaining: number;
    transactions: PaymentTransaction[];
};

type StatusTone = {
    label: string;
    className: string;
    icon: typeof Clock3;
};

const statusTone = (status: string): StatusTone => {
    const normalized = status.trim().toLowerCase();
    if (["created", "pending", "authorized"].includes(normalized)) {
        return {
            label: "Pending",
            className: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
            icon: Clock3,
        };
    }
    if (["failed", "falied", "cancelled", "canceled", "expired"].includes(normalized)) {
        return {
            label: "Failed",
            className: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300",
            icon: XCircle,
        };
    }
    if (["paid", "captured", "success", "completed"].includes(normalized)) {
        return {
            label: "Paid",
            className: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
            icon: CheckCircle2,
        };
    }
    return {
        label: status || "Unknown",
        className: "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
        icon: AlertCircle,
    };
};

const formatAmount = (transaction: PaymentTransaction) => {
    const amount = transaction.breakdown?.total_amount ?? transaction.amount_paise / 100;
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: transaction.currency || "INR",
        minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
};

const formatDate = (value: string | null) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
};

const safePaymentUrl = (value: string) => {
    try {
        const url = new URL(value);
        return url.protocol === "https:" ? url.toString() : null;
    } catch {
        return null;
    }
};

export default function PaymentsPage() {
    const router = useRouter();
    const [data, setData] = useState<TransactionsResponse | null>(null);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadTransactions = useCallback(async (requestedPage: number) => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`/api/user-payment/transactions?page=${requestedPage}&page_size=20`, {
                cache: "no-store",
            });
            const result = await response.json().catch(() => ({}));

            if (response.status === 401 || result?.code === "AUTH_REQUIRED") {
                router.replace(`/login?next=${encodeURIComponent("/payments")}`);
                return;
            }
            if (!response.ok || result?.success === false) {
                throw new Error(result?.error || result?.message || "Unable to load your payments.");
            }

            setData({
                ...result,
                count: Number(result.count) || 0,
                page: Number(result.page) || requestedPage,
                page_size: Number(result.page_size) || 20,
                total_pages: Math.max(Number(result.total_pages) || 1, 1),
                checks_remaining: Number(result.checks_remaining) || 0,
                transactions: Array.isArray(result.transactions) ? result.transactions : [],
            });
        } catch (loadError) {
            setError(loadError instanceof Error ? loadError.message : "Unable to load your payments.");
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        void loadTransactions(page);
    }, [loadTransactions, page]);

    const summary = useMemo(() => {
        const transactions = data?.transactions ?? [];
        return {
            paid: transactions.filter((item) => statusTone(item.status).label === "Paid").length,
            pending: transactions.filter((item) => statusTone(item.status).label === "Pending").length,
            failed: transactions.filter((item) => statusTone(item.status).label === "Failed").length,
        };
    }, [data]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            <UserDashboardNavigation currentPage="payments" />
            <main className="min-h-[calc(100vh-4rem)] dark:bg-slate-900 md:ml-60">
                <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200 dark:shadow-none">
                                    <CreditCard className="h-6 w-6" />
                                </span>
                                <div>
                                    <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                                        Payments
                                    </h1>
                                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                Verification payments, invoices and available checks in one place.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => void loadTransactions(page)}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                            Refresh
                        </button>
                    </div>

                    <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Payment summary">
                        {[
                            { label: "Total transactions", value: data?.count ?? 0, icon: CreditCard, tone: "text-violet-600 bg-violet-100 dark:bg-violet-950" },
                            { label: "Checks remaining", value: data?.checks_remaining ?? 0, icon: ShieldCheck, tone: "text-emerald-600 bg-emerald-100 dark:bg-emerald-950" },
                            { label: "Pending on this page", value: summary.pending, icon: Clock3, tone: "text-amber-600 bg-amber-100 dark:bg-amber-950" },
                            { label: "Paid on this page", value: summary.paid, icon: CircleDollarSign, tone: "text-blue-600 bg-blue-100 dark:bg-blue-950" },
                        ].map(({ label, value, icon: Icon, tone }) => (
                            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.55)] dark:border-slate-800 dark:bg-slate-950">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                                        <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
                                    </div>
                                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
                                        <Icon className="h-5 w-5" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>

                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] dark:border-slate-800 dark:bg-slate-950">
                        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
                            <div>
                                <h2 className="font-extrabold text-slate-950 dark:text-white">Transactions</h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Newest payments appear first.</p>
                            </div>
                            {summary.failed > 0 && (
                                <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                                    {summary.failed} failed
                                </span>
                            )}
                        </div>

                        {loading && !data ? (
                            <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-slate-500">
                                <Loader2 className="h-8 w-8 animate-spin text-violet-600" />
                                <p className="text-sm font-semibold">Loading your payments…</p>
                            </div>
                        ) : error ? (
                            <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
                                <AlertCircle className="h-10 w-10 text-red-500" />
                                <h2 className="mt-4 font-extrabold text-slate-950 dark:text-white">Could not load payments</h2>
                                <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">{error}</p>
                                <button onClick={() => void loadTransactions(page)} className="mt-5 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-700">
                                    Try again
                                </button>
                            </div>
                        ) : !data?.transactions.length ? (
                            <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
                                <CreditCard className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                                <h2 className="mt-4 font-extrabold text-slate-950 dark:text-white">No payments yet</h2>
                                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Your verification payments will appear here.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[980px] text-left text-sm">
                                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-950/60 dark:text-slate-400">
                                        <tr>
                                            <th className="px-6 py-3 font-bold">Transaction</th>
                                            <th className="px-4 py-3 font-bold">Date</th>
                                            <th className="px-4 py-3 font-bold">Amount</th>
                                            <th className="px-4 py-3 font-bold">Status</th>
                                            <th className="px-4 py-3 font-bold">Check</th>
                                            <th className="px-6 py-3 text-right font-bold">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {data.transactions.map((transaction) => {
                                            const tone = statusTone(transaction.status);
                                            const StatusIcon = tone.icon;
                                            const paymentUrl = tone.label === "Pending" ? safePaymentUrl(transaction.payment_url) : null;
                                            return (
                                                <tr key={transaction.transaction_id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                                                    <td className="px-6 py-4">
                                                        <p className="font-bold text-slate-900 dark:text-white">#{transaction.transaction_id}</p>
                                                        <p className="mt-1 max-w-[250px] truncate font-mono text-[11px] text-slate-500" title={transaction.order_id}>{transaction.order_id}</p>
                                                        <p className="mt-0.5 max-w-[250px] truncate text-[11px] text-slate-400" title={transaction.receipt}>{transaction.receipt}</p>
                                                    </td>
                                                    <td className="whitespace-nowrap px-4 py-4 text-slate-600 dark:text-slate-300">
                                                        {formatDate(transaction.paid_at || transaction.created_at)}
                                                    </td>
                                                    <td className="whitespace-nowrap px-4 py-4">
                                                        <p className="font-extrabold text-slate-950 dark:text-white">{formatAmount(transaction)}</p>
                                                        <p className="mt-1 text-[11px] text-slate-500">
                                                            Base ₹{transaction.breakdown?.base_amount?.toFixed(2) ?? "—"} + {transaction.breakdown?.gst_percentage ?? 0}% GST
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${tone.className}`}>
                                                            <StatusIcon className="h-3.5 w-3.5" />{tone.label}
                                                        </span>
                                                        {transaction.error_description && <p className="mt-1.5 max-w-48 text-xs text-red-600">{transaction.error_description}</p>}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        {transaction.is_used ? (
                                                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                                                                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Used
                                                            </span>
                                                        ) : tone.label === "Paid" ? (
                                                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Available</span>
                                                        ) : (
                                                            <span className="text-xs text-slate-400">Not available</span>
                                                        )}
                                                        {transaction.used_for && <p className="mt-1 max-w-40 truncate text-[11px] text-slate-500" title={transaction.used_for}>{transaction.used_for}</p>}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        {paymentUrl ? (
                                                            <a href={paymentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white hover:bg-violet-700">
                                                                Complete payment <ExternalLink className="h-3.5 w-3.5" />
                                                            </a>
                                                        ) : transaction.invoice_number ? (
                                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                                                <FileText className="h-4 w-4" />{transaction.invoice_number}
                                                            </span>
                                                        ) : (
                                                            <span className="text-xs text-slate-400">—</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {data && data.total_pages > 1 && (
                            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
                                <p className="text-xs font-semibold text-slate-500">Page {data.page} of {data.total_pages}</p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setPage((current) => Math.max(1, current - 1))}
                                        disabled={loading || page <= 1}
                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
                                    >
                                        <ChevronLeft className="h-4 w-4" /> Previous
                                    </button>
                                    <button
                                        onClick={() => setPage((current) => Math.min(data.total_pages, current + 1))}
                                        disabled={loading || page >= data.total_pages}
                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
                                    >
                                        Next <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}
