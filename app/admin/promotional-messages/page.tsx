'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AdminRouteGuard } from '@/components/AdminRouteGuard';
import { AdminNavbar, AdminSidebar } from '@/components/AdminNavigation';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    Search,
    RefreshCw,
    Download,
    XCircle,
    Calendar,
    Phone,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ShieldAlert,
    Link2,
    Clock,
} from 'lucide-react';
import {
    DateFilterType,
    DATE_FILTER_OPTIONS,
    toLocalISODate,
    getDateRangeForFilter,
    formatDateRangeLabel,
} from '@/lib/dateFilter';
import { getAdminToken } from '@/lib/userBehaviour';

interface PromotionalMessage {
    id: number;
    sender_phone_number: string;
    name: string;
    review: string;
    platform: string;
    message: string;
    status: string;
    slug: string;
    created_at: string;
    updated_at: string;
}

interface PromotionalMessagesResponse {
    success: boolean;
    total: number;
    page: number;
    page_size: number;
    filters?: {
        status?: string;
        sender_phone_number?: string;
        search?: string;
        platform?: string;
        start_date?: string;
        end_date?: string;
    };
    promotional_messages: PromotionalMessage[];
}

const PAGE_SIZE = 20;

const STATUS_OPTIONS = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
];

// Seed list — any other platform the backend returns gets added to the dropdown as it is seen.
const BASE_PLATFORMS = ['whatsapp', 'sms'];

const STATUS_STYLES: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
};

const PLATFORM_STYLES: Record<string, string> = {
    whatsapp: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    sms: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    telegram: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300',
    email: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
};

const titleCase = (value: string) =>
    value ? value.replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '';

const formatDateTime = (value?: string | null) => {
    if (!value) return 'Unknown';
    const d = new Date(value);
    if (isNaN(d.getTime())) return 'Unknown';
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export default function AdminPromotionalMessagesPage() {
    const [messages, setMessages] = useState<PromotionalMessage[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [fetchError, setFetchError] = useState('');

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [platform, setPlatform] = useState('');
    const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
    const [customStart, setCustomStart] = useState('');
    const [customEnd, setCustomEnd] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [knownPlatforms, setKnownPlatforms] = useState<string[]>(BASE_PLATFORMS);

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
    }, [search, status, platform, dateFilter, customStart, customEnd]);

    const loadMessages = useCallback(async (force: boolean = false) => {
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
            page_size: String(PAGE_SIZE),
        });
        if (search) params.append('search', search);
        if (status) params.append('status', status);
        if (platform) params.append('platform', platform);
        if (apiDateRange) {
            params.append('start_date', apiDateRange.start);
            params.append('end_date', apiDateRange.end);
        }

        try {
            const res = await fetch(`/api/admin/promotional-messages?${params.toString()}`, {
                cache: 'no-store',
                headers: { Authorization: `Bearer ${token}` },
            });
            const data: PromotionalMessagesResponse | { error?: string } = await res.json();
            if (!res.ok) {
                setFetchError((data as { error?: string }).error || 'Failed to load promotional messages');
                return;
            }
            const payload = data as PromotionalMessagesResponse;
            const list = payload.promotional_messages ?? [];
            setMessages(list);
            setTotal(payload.total ?? list.length);

            // Keep the platform dropdown in sync with whatever the backend actually sends.
            setKnownPlatforms((prev) => {
                const merged = new Set(prev);
                list.forEach((m) => m.platform && merged.add(m.platform.toLowerCase()));
                return Array.from(merged).sort();
            });
        } catch {
            setFetchError('Network error. Could not reach the server.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [currentPage, search, status, platform, apiDateRange]);

    useEffect(() => {
        loadMessages(false);
    }, [loadMessages]);

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const stats = useMemo(() => ({
        approved: messages.filter((m) => m.status === 'approved').length,
        pending: messages.filter((m) => m.status === 'pending').length,
        platforms: new Set(messages.map((m) => m.platform).filter(Boolean)).size,
    }), [messages]);

    const hasActiveFilters = Boolean(search || status || platform || dateRange);

    const clearFilters = () => {
        setSearchInput('');
        setSearch('');
        setStatus('');
        setPlatform('');
        setDateFilter('all');
        setCustomStart('');
        setCustomEnd('');
    };

    const exportAllData = () => {
        if (messages.length === 0) {
            alert('No data available to export.');
            return;
        }
        const blob = new Blob([JSON.stringify(messages, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `admin-promotional-messages-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <AdminRouteGuard>
            <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
                <AdminSidebar currentPage="promotional-messages" />

                <div className="flex-1 flex flex-col md:ml-60">
                    <AdminNavbar currentPage="Promotional Messages" />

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
                                        <MessageSquare className="h-8 w-8 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                            Promotional Messages
                                        </h1>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Promotional and offer messages reported across messaging platforms
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    {/* Date Filter Dropdown */}
                                    <select
                                        value={dateFilter}
                                        onChange={(e) => setDateFilter(e.target.value as DateFilterType)}
                                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                                        disabled={loading}
                                    >
                                        {DATE_FILTER_OPTIONS.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>

                                    {/* Custom Date Range */}
                                    {dateFilter === 'custom' && (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="date"
                                                value={customStart}
                                                max={customEnd || todayISO}
                                                onChange={(e) => setCustomStart(e.target.value)}
                                                aria-label="From date"
                                                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                                            />
                                            <span className="text-sm text-gray-500 dark:text-gray-400">to</span>
                                            <input
                                                type="date"
                                                value={customEnd}
                                                min={customStart || undefined}
                                                max={todayISO}
                                                onChange={(e) => setCustomEnd(e.target.value)}
                                                aria-label="To date"
                                                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                                            />
                                        </div>
                                    )}

                                    <button
                                        onClick={() => loadMessages(true)}
                                        disabled={refreshing || loading}
                                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg transition-colors"
                                    >
                                        <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                                        {refreshing ? 'Refreshing...' : 'Refresh'}
                                    </button>

                                    <button
                                        onClick={exportAllData}
                                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                                    >
                                        <Download className="h-4 w-4" />
                                        Export All
                                    </button>
                                </div>
                            </motion.div>

                            {/* Stats Bar */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="flex items-center justify-between gap-4 py-3 px-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
                            >
                                <div className="flex items-center space-x-6">
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                                            {loading ? '-' : total}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                            {hasActiveFilters ? 'Matching' : 'Total'} Messages
                                        </div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                            {loading ? '-' : messages.length}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">On This Page</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-green-600 dark:text-green-400">
                                            {loading ? '-' : stats.approved}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Approved</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                                            {loading ? '-' : stats.pending}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Pending</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                                            {loading ? '-' : stats.platforms}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Platforms</div>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                                    {dateRange && (
                                        <span className="flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                                            <Calendar className="h-3 w-3" />
                                            {dateRangeLabel}
                                        </span>
                                    )}
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span>Live updates</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Search & Filters */}
                            <Card className="p-5 mb-5 border-0 shadow-lg bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                                <div className="space-y-4">
                                    <div className="relative group">
                                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 w-4 h-4 transition-colors duration-200" />
                                        <input
                                            type="text"
                                            placeholder="Search messages by sender number, name, or message text..."
                                            value={searchInput}
                                            onChange={(e) => setSearchInput(e.target.value)}
                                            className="w-full pl-11 pr-24 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400 text-sm font-medium shadow-sm hover:shadow-md"
                                        />
                                        {searchInput && (
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                                                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                                                    {loading ? '...' : `${total} found`}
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

                                    <div className="flex flex-wrap items-center gap-3">
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                                        >
                                            {STATUS_OPTIONS.map((option) => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>

                                        <select
                                            value={platform}
                                            onChange={(e) => setPlatform(e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500"
                                        >
                                            <option value="">All Platforms</option>
                                            {knownPlatforms.map((value) => (
                                                <option key={value} value={value}>
                                                    {titleCase(value)}
                                                </option>
                                            ))}
                                        </select>

                                        {hasActiveFilters && (
                                            <button
                                                onClick={clearFilters}
                                                className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                                            >
                                                <XCircle className="h-3.5 w-3.5" />
                                                Clear all filters
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </Card>

                            {/* Loading State */}
                            {loading && (
                                <Card className="p-12 text-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    >
                                        <RefreshCw className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                                    </motion.div>
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Loading promotional messages...</h3>
                                    <p className="text-gray-500 dark:text-gray-400">Please wait while we fetch the latest messages</p>
                                </Card>
                            )}

                            {/* Fetch error */}
                            {!loading && fetchError && (
                                <Card className="p-12 text-center">
                                    <ShieldAlert className="h-12 w-12 text-red-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{fetchError}</h3>
                                    <button onClick={() => loadMessages(true)} className="text-sm text-indigo-600 underline">
                                        Try again
                                    </button>
                                </Card>
                            )}

                            {/* Message List */}
                            {!loading && !fetchError && (
                                <div>
                                    {messages.length === 0 ? (
                                        <Card className="p-12 text-center">
                                            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No promotional messages found</h3>
                                            <p className="text-gray-500 dark:text-gray-400">
                                                {hasActiveFilters
                                                    ? 'Try adjusting your search or filters'
                                                    : 'No promotional messages have been reported yet'}
                                            </p>
                                        </Card>
                                    ) : (
                                        <div className="space-y-4">
                                            {messages.map((item) => {
                                                const isExpanded = expandedId === item.id;
                                                const platformKey = (item.platform || '').toLowerCase();

                                                return (
                                                    <div
                                                        key={item.id}
                                                        className={`group border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden ${
                                                            isExpanded
                                                                ? 'bg-gray-50 dark:bg-gray-800'
                                                                : 'bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/80'
                                                        }`}
                                                    >
                                                        <div
                                                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                                                            className="p-4 cursor-pointer"
                                                        >
                                                            <div className="flex items-start gap-3">
                                                                <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm bg-gradient-to-br from-indigo-100 to-purple-200 text-indigo-600 dark:from-indigo-900/40 dark:to-purple-800/40 dark:text-indigo-400 transition-all duration-200 group-hover:scale-105">
                                                                    <MessageSquare className="h-5 w-5" />
                                                                </div>

                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                                            Promotional Message
                                                                        </span>
                                                                        <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                                                                            #{item.id}
                                                                        </span>
                                                                        {item.platform && (
                                                                            <span
                                                                                className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${
                                                                                    PLATFORM_STYLES[platformKey] ??
                                                                                    'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                                                                }`}
                                                                            >
                                                                                {titleCase(item.platform)}
                                                                            </span>
                                                                        )}
                                                                    </div>

                                                                    <div className="flex items-center gap-2 mb-1">
                                                                        <Phone className="h-4 w-4 flex-shrink-0 text-gray-400" />
                                                                        <span className="font-mono text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                                                                            {item.sender_phone_number || 'Unknown sender'}
                                                                        </span>
                                                                    </div>

                                                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                                                        {item.name}
                                                                    </div>

                                                                    <p
                                                                        className={`text-sm text-gray-600 dark:text-gray-400 ${
                                                                            isExpanded ? 'whitespace-pre-wrap' : 'line-clamp-2'
                                                                        }`}
                                                                    >
                                                                        {item.message}
                                                                    </p>
                                                                </div>

                                                                <div className="flex items-center gap-3">
                                                                    <div className="text-right hidden sm:block">
                                                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                                                            {formatDateTime(item.created_at)}
                                                                        </div>
                                                                        <span
                                                                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm capitalize ${
                                                                                STATUS_STYLES[item.status] ??
                                                                                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                                                            }`}
                                                                        >
                                                                            {item.status || 'unknown'}
                                                                        </span>
                                                                    </div>

                                                                    <ChevronDown
                                                                        className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                                                                            isExpanded ? 'rotate-180' : ''
                                                                        }`}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {isExpanded && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: 'auto' }}
                                                                className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700"
                                                            >
                                                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4">
                                                                    <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                                                                        <div className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                                            Full Message
                                                                        </div>
                                                                        <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                                                                            {item.message || '—'}
                                                                        </p>
                                                                    </div>

                                                                    <div className="space-y-3">
                                                                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                                                                            <div className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                                                Review Summary
                                                                            </div>
                                                                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                                                                {item.review || '—'}
                                                                            </p>
                                                                        </div>

                                                                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-2">
                                                                            <div className="flex items-start justify-between gap-3">
                                                                                <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                                                    <Link2 className="h-3 w-3" />
                                                                                    Slug
                                                                                </span>
                                                                                <span className="text-xs font-mono text-gray-900 dark:text-white text-right break-all">
                                                                                    {item.slug || '—'}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex items-center justify-between gap-3">
                                                                                <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                                                    <Clock className="h-3 w-3" />
                                                                                    Created
                                                                                </span>
                                                                                <span className="text-xs font-semibold text-gray-900 dark:text-white">
                                                                                    {formatDateTime(item.created_at)}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex items-center justify-between gap-3">
                                                                                <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                                                    <Clock className="h-3 w-3" />
                                                                                    Updated
                                                                                </span>
                                                                                <span className="text-xs font-semibold text-gray-900 dark:text-white">
                                                                                    {formatDateTime(item.updated_at)}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Pagination */}
                            {!loading && !fetchError && messages.length > 0 && totalPages > 1 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
                                >
                                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                        <span>Page {currentPage} of {totalPages}</span>
                                        <span>•</span>
                                        <span>{total} {hasActiveFilters ? 'matching items' : 'total items'}</span>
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
