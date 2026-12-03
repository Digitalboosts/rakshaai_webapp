'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AdminRouteGuard } from '@/components/AdminRouteGuard';
import { AdminNavbar, AdminSidebar } from '@/components/AdminNavigation';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import {
    CreditCard,
    Search,
    RefreshCw,
    Download,
    XCircle,
    Calendar,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ShieldAlert,
    Link2,
    CheckCircle2,
    Clock,
    FileText,
    Mail,
    AlertTriangle,
    Copy,
    Phone,
    BadgeCheck,
    User as UserIcon,
} from 'lucide-react';
import {
    DateFilterType,
    DATE_FILTER_OPTIONS,
    toLocalISODate,
    getDateRangeForFilter,
    formatDateRangeLabel,
} from '@/lib/dateFilter';
import { getAdminToken } from '@/lib/userBehaviour';
import {
    Transaction,
    TransactionsResponse,
    TransactionsSummary,
    TRANSACTION_STATUSES,
    PAYMENT_METHOD_OPTIONS,
    DATE_FIELD_OPTIONS,
    USED_FILTER_OPTIONS,
    TRANSACTION_PAGE_SIZE_OPTIONS,
    statusStyle,
    statusDotStyle,
    methodStyle,
    titleCase,
    rupeesFromTransaction,
    formatINR,
    formatDateTime,
    orDash,
    payerName,
    formatDateOnly,
    transactionsToCsv,
    downloadFile,
} from '@/lib/transactions';

export default function AdminTransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [summary, setSummary] = useState<TransactionsSummary | null>(null);
    const [count, setCount] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [fetchError, setFetchError] = useState('');

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [statuses, setStatuses] = useState<string[]>([]);
    const [method, setMethod] = useState('');
    const [isUsed, setIsUsed] = useState('');
    const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
    const [customStart, setCustomStart] = useState('');
    const [customEnd, setCustomEnd] = useState('');
    const [dateField, setDateField] = useState('created_at');
    const [pageSize, setPageSize] = useState(TRANSACTION_PAGE_SIZE_OPTIONS[0]);
    const [currentPage, setCurrentPage] = useState(1);
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [copiedKey, setCopiedKey] = useState('');

    const todayISO = toLocalISODate(new Date());

    const dateRange = useMemo(
        () => getDateRangeForFilter(dateFilter, customStart, customEnd),
        [dateFilter, customStart, customEnd]
    );
    const dateRangeLabel = dateRange ? formatDateRangeLabel(dateRange) : '';
    const apiDateRange = useMemo(
        () => (dateRange
            ? { start: toLocalISODate(dateRange.start), end: toLocalISODate(dateRange.end) }
            : null),
        [dateRange]
    );

    // The search box hits the API — debounce so typing doesn't fire a request per keystroke.
    useEffect(() => {
        const timer = setTimeout(() => setSearch(searchInput.trim()), 400);
        return () => clearTimeout(timer);
    }, [searchInput]);

    // Any filter change invalidates the current page number.
    useEffect(() => {
        setCurrentPage(1);
    }, [search, statuses, method, isUsed, dateFilter, customStart, customEnd, dateField, pageSize]);

    const loadTransactions = useCallback(async (force: boolean = false) => {
        const token = getAdminToken();
        if (!token) {
            setFetchError('Admin session not found. Please log in again.');
            setLoading(false);
            return;
        }
        if (force) setRefreshing(true);
        else setLoading(true);
        setFetchError('');

        const params = new URLSearchParams({
            page: String(currentPage),
            page_size: String(pageSize),
        });
        if (search) params.append('search', search);
        // Upstream accepts a repeatable or comma separated status filter.
        statuses.forEach((s) => params.append('status', s));
        if (method) params.append('method', method);
        if (isUsed) params.append('is_used', isUsed);
        if (apiDateRange) {
            params.append('start_date', apiDateRange.start);
            params.append('end_date', apiDateRange.end);
            params.append('date_field', dateField);
        }

        try {
            const res = await fetch(`/api/admin/transactions?${params.toString()}`, {
                cache: 'no-store',
                headers: { Authorization: `Bearer ${token}` },
            });
            const data: TransactionsResponse | { error?: string } = await res.json();
            if (!res.ok) {
                setFetchError((data as { error?: string }).error || 'Failed to load transactions');
                return;
            }
            const payload = data as TransactionsResponse;
            const list = payload.transactions ?? [];
            setTransactions(list);
            setSummary(payload.summary ?? null);
            setCount(payload.count ?? list.length);
            setTotalPages(Math.max(1, payload.total_pages ?? 1));
        } catch {
            setFetchError('Network error. Could not reach the server.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [currentPage, pageSize, search, statuses, method, isUsed, apiDateRange, dateField]);

    useEffect(() => {
        loadTransactions(false);
    }, [loadTransactions]);

    const hasActiveFilters = Boolean(
        search || statuses.length > 0 || method || isUsed || dateRange
    );

    const clearFilters = () => {
        setSearchInput('');
        setSearch('');
        setStatuses([]);
        setMethod('');
        setIsUsed('');
        setDateFilter('all');
        setCustomStart('');
        setCustomEnd('');
        setDateField('created_at');
    };

    const toggleStatus = (status: string) => {
        setStatuses((prev) =>
            prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
        );
    };

    const copyValue = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            setTimeout(() => setCopiedKey(''), 1500);
        } catch {
            /* Clipboard blocked — nothing useful to show the admin here. */
        }
    };

    const exportCsv = () => {
        if (transactions.length === 0) return;
        downloadFile(
            transactionsToCsv(transactions),
            `admin-transactions-${todayISO}.csv`,
            'text/csv;charset=utf-8;'
        );
    };

    const exportJson = () => {
        if (transactions.length === 0) return;
        downloadFile(
            JSON.stringify({ summary, count, transactions }, null, 2),
            `admin-transactions-${todayISO}.json`,
            'application/json'
        );
    };

    // Summary is server side, so it reflects the active filters rather than just this page.
    const statusCounts = summary?.status_counts ?? {};

    const summaryTiles = [
        {
            label: 'Total Transactions',
            value: loading ? '-' : String(summary?.total_transactions ?? count),
            tone: 'text-gray-900 dark:text-white',
        },
        {
            label: 'Total Value',
            value: loading ? '-' : formatINR(summary?.total_amount ?? 0),
            tone: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Collected',
            value: loading ? '-' : formatINR(summary?.total_paid_amount ?? 0),
            tone: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Paid',
            value: loading ? '-' : String(statusCounts.paid ?? 0),
            tone: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Pending',
            value: loading ? '-' : String((statusCounts.created ?? 0) + (statusCounts.attempted ?? 0)),
            tone: 'text-blue-600 dark:text-blue-400',
        },
        {
            label: 'Failed',
            value: loading ? '-' : String((statusCounts.failed ?? 0) + (statusCounts.cancelled ?? 0)),
            tone: 'text-red-600 dark:text-red-400',
        },
        {
            label: 'Checks Spent',
            value: loading ? '-' : String(summary?.used_checks ?? 0),
            tone: 'text-violet-600 dark:text-violet-400',
        },
        {
            label: 'Unused Paid',
            value: loading ? '-' : String(summary?.unused_paid_checks ?? 0),
            tone: 'text-amber-600 dark:text-amber-400',
        },
    ];

    return (
        <AdminRouteGuard>
            <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
                <AdminSidebar currentPage="transactions" />

                <div className="flex-1 flex flex-col md:ml-60">
                    <AdminNavbar currentPage="Payment History" />

                    <main className="flex-1 overflow-auto pt-14">
                        <div className="p-6 space-y-6">
                            {/* Header */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                                        <CreditCard className="h-8 w-8 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                            Payment History
                                        </h1>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Every user payment, its status, and whether the paid check was spent
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => loadTransactions(true)}
                                        disabled={refreshing}
                                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg transition-colors"
                                    >
                                        <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                                        {refreshing ? 'Refreshing...' : 'Refresh'}
                                    </button>

                                    <button
                                        onClick={exportCsv}
                                        disabled={transactions.length === 0}
                                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-lg transition-colors"
                                    >
                                        <Download className="h-4 w-4" />
                                        Export CSV
                                    </button>

                                    <button
                                        onClick={exportJson}
                                        disabled={transactions.length === 0}
                                        className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-800 disabled:opacity-50 text-white rounded-lg transition-colors"
                                    >
                                        <FileText className="h-4 w-4" />
                                        JSON
                                    </button>
                                </div>
                            </motion.div>

                            {/* Summary bar — server side totals, so these follow the active filters */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-px overflow-hidden rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-200 dark:bg-gray-600"
                            >
                                {summaryTiles.map((tile) => (
                                    <div
                                        key={tile.label}
                                        className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 px-3 py-3 text-center"
                                    >
                                        <div className={`text-lg font-bold truncate ${tile.tone}`} title={tile.value}>
                                            {tile.value}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                            {tile.label}
                                        </div>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Filters */}
                            <Card className="p-5 border-0 shadow-lg bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                                <div className="space-y-4">
                                    {/* Search */}
                                    <div className="relative group">
                                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 w-4 h-4 transition-colors duration-200" />
                                        <input
                                            type="text"
                                            placeholder="Search by user ID, name, email, phone, order ID, payment ID, invoice or VPA..."
                                            value={searchInput}
                                            onChange={(e) => setSearchInput(e.target.value)}
                                            className="w-full pl-11 pr-24 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400 text-sm font-medium shadow-sm hover:shadow-md"
                                        />
                                        {searchInput && (
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                                                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                                                    {count} found
                                                </div>
                                                <button
                                                    onClick={() => setSearchInput('')}
                                                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                                >
                                                    <XCircle className="h-4 w-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Status chips */}
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mr-1">
                                            Status
                                        </span>
                                        {TRANSACTION_STATUSES.map((s) => {
                                            const active = statuses.includes(s);
                                            return (
                                                <button
                                                    key={s}
                                                    onClick={() => toggleStatus(s)}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${active
                                                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                                                        : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-500'
                                                        }`}
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full ${statusDotStyle(s)}`} />
                                                    {titleCase(s)}
                                                    {typeof statusCounts[s] === 'number' && (
                                                        <span className="text-gray-400">({statusCounts[s]})</span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Dropdown filters */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                                        <select
                                            value={method}
                                            onChange={(e) => setMethod(e.target.value)}
                                            className="px-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            {PAYMENT_METHOD_OPTIONS.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={isUsed}
                                            onChange={(e) => setIsUsed(e.target.value)}
                                            className="px-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            {USED_FILTER_OPTIONS.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={dateFilter}
                                            onChange={(e) => setDateFilter(e.target.value as DateFilterType)}
                                            className="px-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            {DATE_FILTER_OPTIONS.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={dateField}
                                            onChange={(e) => setDateField(e.target.value)}
                                            disabled={dateFilter === 'all'}
                                            className="px-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
                                        >
                                            {DATE_FIELD_OPTIONS.map((o) => (
                                                <option key={o.value} value={o.value}>{o.label}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={pageSize}
                                            onChange={(e) => setPageSize(Number(e.target.value))}
                                            className="px-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            {TRANSACTION_PAGE_SIZE_OPTIONS.map((n) => (
                                                <option key={n} value={n}>{n} per page</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Custom date inputs */}
                                    {dateFilter === 'custom' && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div className="relative">
                                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                                <input
                                                    type="date"
                                                    value={customStart}
                                                    max={customEnd || todayISO}
                                                    onChange={(e) => setCustomStart(e.target.value)}
                                                    className="w-full pl-9 pr-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                                <input
                                                    type="date"
                                                    value={customEnd}
                                                    min={customStart}
                                                    max={todayISO}
                                                    onChange={(e) => setCustomEnd(e.target.value)}
                                                    className="w-full pl-9 pr-3 py-2 text-sm border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {hasActiveFilters && (
                                        <div className="flex flex-wrap items-center gap-2 pt-1">
                                            {dateRangeLabel && (
                                                <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                                                    <Clock className="h-3 w-3" />
                                                    {dateRangeLabel} on {DATE_FIELD_OPTIONS.find((o) => o.value === dateField)?.label.toLowerCase()}
                                                </span>
                                            )}
                                            <button
                                                onClick={clearFilters}
                                                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                            >
                                                <XCircle className="h-3.5 w-3.5" />
                                                Clear all filters
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </Card>

                            {/* Loading */}
                            {loading && (
                                <Card className="p-12 text-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    >
                                        <RefreshCw className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                                    </motion.div>
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Loading payment history...</h3>
                                    <p className="text-gray-500 dark:text-gray-400">Fetching the latest transactions</p>
                                </Card>
                            )}

                            {/* Error */}
                            {!loading && fetchError && (
                                <Card className="p-12 text-center">
                                    <ShieldAlert className="h-12 w-12 text-red-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{fetchError}</h3>
                                    <button onClick={() => loadTransactions(true)} className="text-sm text-indigo-600 underline">
                                        Try again
                                    </button>
                                </Card>
                            )}

                            {/* Transactions */}
                            {!loading && !fetchError && (
                                transactions.length === 0 ? (
                                    <Card className="p-12 text-center">
                                        <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No transactions found</h3>
                                        <p className="text-gray-500 dark:text-gray-400">
                                            {hasActiveFilters ? 'Try adjusting or clearing the filters' : 'No payments have been recorded yet'}
                                        </p>
                                    </Card>
                                ) : (
                                    <div className="space-y-3">
                                        {transactions.map((txn) => {
                                            const expanded = expandedId === txn.transaction_id;
                                            const amount = rupeesFromTransaction(txn);
                                            const isPaid = (txn.status || '').toLowerCase() === 'paid';
                                            const hasError = Boolean(txn.error_code || txn.error_description);

                                            return (
                                                <div
                                                    key={txn.transaction_id}
                                                    className="group border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden bg-white dark:bg-gray-900"
                                                >
                                                    <button
                                                        onClick={() => setExpandedId(expanded ? null : txn.transaction_id)}
                                                        className="w-full text-left p-4 hover:bg-gray-50/70 dark:hover:bg-gray-800/50 transition-colors"
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <div
                                                                className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105 ${isPaid
                                                                    ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-600 dark:from-emerald-900/40 dark:to-emerald-800/40 dark:text-emerald-400'
                                                                    : hasError
                                                                        ? 'bg-gradient-to-br from-red-100 to-red-200 text-red-600 dark:from-red-900/40 dark:to-red-800/40 dark:text-red-400'
                                                                        : 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 dark:from-blue-900/40 dark:to-blue-800/40 dark:text-blue-400'
                                                                    }`}
                                                            >
                                                                {isPaid ? <CheckCircle2 className="h-5 w-5" /> : hasError ? <AlertTriangle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                                                            </div>

                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                                                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                                        TXN #{txn.transaction_id}
                                                                    </span>
                                                                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold ${statusStyle(txn.status)}`}>
                                                                        <span className={`w-1.5 h-1.5 rounded-full ${statusDotStyle(txn.status)}`} />
                                                                        {titleCase(txn.status)}
                                                                    </span>
                                                                    {txn.method && (
                                                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${methodStyle(txn.method)}`}>
                                                                            {txn.method.toUpperCase()}
                                                                        </span>
                                                                    )}
                                                                    {txn.is_used && (
                                                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/30 text-xs font-medium text-violet-700 dark:text-violet-300">
                                                                            Check spent
                                                                        </span>
                                                                    )}
                                                                    {isPaid && !txn.is_used && (
                                                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/30 text-xs font-medium text-amber-700 dark:text-amber-300">
                                                                            Unused credit
                                                                        </span>
                                                                    )}
                                                                    {txn.invoice_email_sent && (
                                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-900/30 text-xs font-medium text-sky-700 dark:text-sky-300">
                                                                            <Mail className="h-3 w-3" />
                                                                            Invoice sent
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="flex items-center gap-2 mb-1 min-w-0">
                                                                    <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight truncate">
                                                                        {payerName(txn)}
                                                                    </span>
                                                                    {txn.user?.is_email_verified && (
                                                                        <BadgeCheck className="h-4 w-4 flex-shrink-0 text-emerald-500" aria-label="Email verified" />
                                                                    )}
                                                                    {txn.user?.is_active === false && (
                                                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400">
                                                                            Inactive
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1 text-xs text-gray-500 dark:text-gray-400">
                                                                    <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">
                                                                        {txn.user_id}
                                                                    </span>
                                                                    {txn.user?.email && (
                                                                        <span className="flex items-center gap-1 truncate">
                                                                            <Mail className="h-3 w-3 flex-shrink-0" />
                                                                            {txn.user.email}
                                                                        </span>
                                                                    )}
                                                                    {txn.user?.phone && (
                                                                        <span className="flex items-center gap-1">
                                                                            <Phone className="h-3 w-3 flex-shrink-0" />
                                                                            {txn.user.phone}
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                                                                    <span className="font-mono truncate">{orDash(txn.receipt)}</span>
                                                                    {txn.invoice_number && (
                                                                        <span className="flex items-center gap-1 font-mono">
                                                                            <FileText className="h-3 w-3 flex-shrink-0" />
                                                                            {txn.invoice_number}
                                                                        </span>
                                                                    )}
                                                                    {txn.used_for && (
                                                                        <span className="truncate">Used for {titleCase(txn.used_for)}</span>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center gap-2 flex-shrink-0">
                                                                <div className="text-right">
                                                                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                                        {formatINR(amount, txn.currency)}
                                                                    </div>
                                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                                        {formatDateTime(txn.paid_at ?? txn.created_at)}
                                                                    </div>
                                                                </div>
                                                                <ChevronDown
                                                                    className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </button>

                                                    {expanded && (
                                                        <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-800/40 px-4 py-4 space-y-4">
                                                            {/* Payer profile — only rendered when the backend nested one */}
                                                            {txn.user && (
                                                                <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-3">
                                                                    <div className="flex items-center gap-2 mb-2">
                                                                        <UserIcon className="h-3.5 w-3.5 text-gray-400" />
                                                                        <span className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                                            Payer
                                                                        </span>
                                                                    </div>
                                                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                                                                        {([
                                                                            ['Full name', txn.user.full_name],
                                                                            ['User ID', txn.user.user_id ?? txn.user_id],
                                                                            ['Email', txn.user.email],
                                                                            ['Phone', txn.user.phone],
                                                                            ['Gender', titleCase(txn.user.gender)],
                                                                            ['Date of birth', formatDateOnly(txn.user.birth_date)],
                                                                            ['Email verified', txn.user.is_email_verified ? 'Yes' : 'No'],
                                                                            ['Account active', txn.user.is_active === false ? 'No' : 'Yes'],
                                                                            ['Registered', formatDateTime(txn.user.registered_at)],
                                                                        ] as [string, string | undefined][]).map(([label, value]) => (
                                                                            <div key={label} className="flex items-start gap-2 text-xs">
                                                                                <span className="min-w-[92px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                                                    {label}
                                                                                </span>
                                                                                <span className="text-gray-800 dark:text-gray-200 break-all flex-1">
                                                                                    {orDash(value)}
                                                                                </span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <div className="mt-3 flex flex-wrap gap-2">
                                                                        <button
                                                                            onClick={() => setSearchInput(txn.user_id)}
                                                                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                                                        >
                                                                            <Search className="h-3 w-3" />
                                                                            Show all payments by this user
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Amount breakdown */}
                                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                                {[
                                                                    ['Base amount', formatINR(txn.breakdown?.base_amount ?? 0, txn.currency)],
                                                                    [`GST (${txn.breakdown?.gst_percentage ?? 0}%)`, formatINR(txn.breakdown?.gst_amount ?? 0, txn.currency)],
                                                                    ['Total', formatINR(amount, txn.currency)],
                                                                    ['Amount in paise', String(txn.amount_paise ?? '—')],
                                                                ].map(([label, value]) => (
                                                                    <div key={label} className="rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2">
                                                                        <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
                                                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{value}</div>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            {/* Reference fields */}
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                                                                {([
                                                                    ['Order ID', txn.order_id],
                                                                    ['Payment ID', txn.payment_id],
                                                                    ['Payment link ID', txn.payment_link_id],
                                                                    ['Receipt', txn.receipt],
                                                                    ['Invoice number', txn.invoice_number],
                                                                    ['Invoice email sent', txn.invoice_email_sent ? 'Yes' : 'No'],
                                                                    ['Created at', formatDateTime(txn.created_at)],
                                                                    ['Paid at', formatDateTime(txn.paid_at)],
                                                                    ['Check spent', txn.is_used ? 'Yes' : 'No'],
                                                                    ['Used at', formatDateTime(txn.used_at)],
                                                                    ['Used for', txn.used_for],
                                                                    ['Used reference', txn.used_reference],
                                                                ] as [string, string | undefined][]).map(([label, value]) => {
                                                                    const display = orDash(value);
                                                                    const copyKey = `${txn.transaction_id}-${label}`;
                                                                    const copyable = display !== '—' && Boolean(value);
                                                                    return (
                                                                        <div key={label} className="flex items-start gap-2 text-xs py-1 border-b border-dashed border-gray-200 dark:border-gray-700 last:border-0">
                                                                            <span className="min-w-[124px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                                                {label}
                                                                            </span>
                                                                            <span className="font-mono text-gray-800 dark:text-gray-200 break-all flex-1">
                                                                                {display}
                                                                            </span>
                                                                            {copyable && (
                                                                                <button
                                                                                    onClick={() => copyValue(copyKey, value as string)}
                                                                                    className="flex-shrink-0 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                                                                                    title="Copy"
                                                                                >
                                                                                    {copiedKey === copyKey
                                                                                        ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                                                                        : <Copy className="h-3.5 w-3.5" />}
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>

                                                            {/* Error detail */}
                                                            {hasError && (
                                                                <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 px-3 py-2">
                                                                    <div className="text-xs font-bold uppercase tracking-wide text-red-700 dark:text-red-400">
                                                                        Payment error
                                                                    </div>
                                                                    <div className="text-xs text-red-800 dark:text-red-300 mt-0.5">
                                                                        {orDash(txn.error_code)} {txn.error_description ? `— ${txn.error_description}` : ''}
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {txn.payment_url && (
                                                                <a
                                                                    href={txn.payment_url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                                                >
                                                                    <Link2 className="h-3.5 w-3.5" />
                                                                    Open Razorpay payment link
                                                                </a>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )
                            )}

                            {/* Pagination */}
                            {!loading && !fetchError && transactions.length > 0 && totalPages > 1 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
                                >
                                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                        <span>Page {currentPage} of {totalPages}</span>
                                        <span>•</span>
                                        <span>{count} {hasActiveFilters ? 'matching transactions' : 'total transactions'}</span>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                            disabled={currentPage === 1 || loading}
                                            className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <ChevronLeft className="h-4 w-4 mr-1" />
                                            Previous
                                        </button>

                                        <button
                                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                            disabled={currentPage >= totalPages || loading}
                                            className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Next
                                            <ChevronRight className="h-4 w-4 ml-1" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </AdminRouteGuard>
    );
}
