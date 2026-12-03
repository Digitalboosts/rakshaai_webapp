/**
 * Types and formatting helpers for the admin payment history page.
 *
 * Shapes mirror dashboard/user/transactions/ on the backend. Every field is
 * treated as optional on read, because the upstream sends empty strings rather
 * than nulls for unset values and adds fields over time.
 */

export interface TransactionBreakdown {
    base_amount?: number;
    gst_percentage?: number;
    gst_amount?: number;
    total_amount?: number;
}

/** Payer profile the backend nests on each transaction. Absent on older records. */
export interface TransactionUser {
    user_id?: string;
    full_name?: string;
    email?: string;
    phone?: string;
    birth_date?: string | null;
    gender?: string;
    is_email_verified?: boolean;
    is_active?: boolean;
    registered_at?: string;
}

export interface Transaction {
    transaction_id: number;
    user_id: string;
    user?: TransactionUser | null;
    order_id?: string;
    payment_id?: string;
    payment_url?: string;
    payment_link_id?: string;
    receipt?: string;
    status: string;
    method?: string;
    currency?: string;
    amount_paise?: number;
    breakdown?: TransactionBreakdown;
    is_used?: boolean;
    used_at?: string | null;
    used_for?: string;
    used_reference?: string;
    invoice_number?: string;
    invoice_email_sent?: boolean;
    error_code?: string;
    error_description?: string;
    created_at?: string;
    paid_at?: string | null;
}

export interface TransactionsSummary {
    total_transactions?: number;
    total_amount?: number;
    total_paid_amount?: number;
    status_counts?: Record<string, number>;
    used_checks?: number;
    unused_paid_checks?: number;
}

export interface TransactionsResponse {
    success: boolean;
    count: number;
    page: number;
    page_size: number;
    total_pages: number;
    filters?: Record<string, unknown>;
    summary?: TransactionsSummary;
    transactions: Transaction[];
}

export const TRANSACTION_STATUSES = ['created', 'paid', 'failed', 'cancelled', 'attempted', 'refunded'] as const;

export const PAYMENT_METHOD_OPTIONS = [
    { value: '', label: 'All Methods' },
    { value: 'upi', label: 'UPI' },
    { value: 'card', label: 'Card' },
    { value: 'netbanking', label: 'Netbanking' },
    { value: 'wallet', label: 'Wallet' },
    { value: 'emi', label: 'EMI' },
];

export const DATE_FIELD_OPTIONS = [
    { value: 'created_at', label: 'Created date' },
    { value: 'paid_at', label: 'Paid date' },
    { value: 'updated_at', label: 'Updated date' },
];

export const USED_FILTER_OPTIONS = [
    { value: '', label: 'Used and unused' },
    { value: 'true', label: 'Check spent' },
    { value: 'false', label: 'Check unspent' },
];

export const TRANSACTION_PAGE_SIZE_OPTIONS = [20, 50, 100];

/** Badge colours per payment status. Unknown statuses fall back to grey. */
export const STATUS_STYLES: Record<string, string> = {
    paid: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    created: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    attempted: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    cancelled: 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    refunded: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300',
};

export const STATUS_DOT_STYLES: Record<string, string> = {
    paid: 'bg-emerald-500',
    created: 'bg-blue-500',
    attempted: 'bg-yellow-500',
    failed: 'bg-red-500',
    cancelled: 'bg-gray-400',
    refunded: 'bg-violet-500',
};

export const METHOD_STYLES: Record<string, string> = {
    upi: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    card: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
    netbanking: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300',
    wallet: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
    emi: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
};

export const statusStyle = (status?: string) =>
    STATUS_STYLES[(status || '').toLowerCase()] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';

export const statusDotStyle = (status?: string) =>
    STATUS_DOT_STYLES[(status || '').toLowerCase()] || 'bg-gray-400';

export const methodStyle = (method?: string) =>
    METHOD_STYLES[(method || '').toLowerCase()] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';

export const titleCase = (value?: string) =>
    value ? value.replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '';

/**
 * Amounts arrive both as paise (amount_paise) and as rupees (breakdown.total_amount).
 * Paise is the authoritative integer, so prefer it and fall back to the breakdown.
 */
export const rupeesFromTransaction = (txn: Transaction): number => {
    if (typeof txn.amount_paise === 'number') return txn.amount_paise / 100;
    return txn.breakdown?.total_amount ?? 0;
};

export const formatINR = (rupees: number, currency = 'INR') => {
    try {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency || 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(rupees);
    } catch {
        return `₹${rupees.toFixed(2)}`;
    }
};

export const formatDateTime = (value?: string | null) => {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

/** Empty strings are how the backend represents "not set", so treat them as blank. */
export const orDash = (value?: string | null) => (value && value.trim() ? value : '—');

/** Falls back to the user_id when the nested profile is missing or unnamed. */
export const payerName = (txn: Transaction) => {
    const name = txn.user?.full_name?.trim();
    return name || txn.user_id || 'Unknown user';
};

export const formatDateOnly = (value?: string | null) => {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
};

const CSV_COLUMNS: { header: string; value: (t: Transaction) => string | number }[] = [
    { header: 'Transaction ID', value: (t) => t.transaction_id },
    { header: 'User ID', value: (t) => t.user_id ?? '' },
    { header: 'Name', value: (t) => t.user?.full_name ?? '' },
    { header: 'Email', value: (t) => t.user?.email ?? '' },
    { header: 'Phone', value: (t) => t.user?.phone ?? '' },
    { header: 'Email Verified', value: (t) => (t.user?.is_email_verified ? 'yes' : 'no') },
    { header: 'Account Active', value: (t) => (t.user?.is_active === false ? 'no' : 'yes') },
    { header: 'Registered At', value: (t) => t.user?.registered_at ?? '' },
    { header: 'Status', value: (t) => t.status ?? '' },
    { header: 'Method', value: (t) => t.method ?? '' },
    { header: 'Currency', value: (t) => t.currency ?? 'INR' },
    { header: 'Amount', value: (t) => rupeesFromTransaction(t).toFixed(2) },
    { header: 'Base Amount', value: (t) => t.breakdown?.base_amount ?? '' },
    { header: 'GST %', value: (t) => t.breakdown?.gst_percentage ?? '' },
    { header: 'GST Amount', value: (t) => t.breakdown?.gst_amount ?? '' },
    { header: 'Order ID', value: (t) => t.order_id ?? '' },
    { header: 'Payment ID', value: (t) => t.payment_id ?? '' },
    { header: 'Payment Link ID', value: (t) => t.payment_link_id ?? '' },
    { header: 'Payment URL', value: (t) => t.payment_url ?? '' },
    { header: 'Receipt', value: (t) => t.receipt ?? '' },
    { header: 'Invoice Number', value: (t) => t.invoice_number ?? '' },
    { header: 'Invoice Email Sent', value: (t) => (t.invoice_email_sent ? 'yes' : 'no') },
    { header: 'Check Used', value: (t) => (t.is_used ? 'yes' : 'no') },
    { header: 'Used At', value: (t) => t.used_at ?? '' },
    { header: 'Used For', value: (t) => t.used_for ?? '' },
    { header: 'Used Reference', value: (t) => t.used_reference ?? '' },
    { header: 'Error Code', value: (t) => t.error_code ?? '' },
    { header: 'Error Description', value: (t) => t.error_description ?? '' },
    { header: 'Created At', value: (t) => t.created_at ?? '' },
    { header: 'Paid At', value: (t) => t.paid_at ?? '' },
];

const escapeCsv = (value: string | number) => {
    const s = String(value ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const transactionsToCsv = (transactions: Transaction[]) => {
    const header = CSV_COLUMNS.map((c) => escapeCsv(c.header)).join(',');
    const rows = transactions.map((t) => CSV_COLUMNS.map((c) => escapeCsv(c.value(t))).join(','));
    return [header, ...rows].join('\n');
};

export const downloadFile = (contents: string, filename: string, mime: string) => {
    const blob = new Blob([contents], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
