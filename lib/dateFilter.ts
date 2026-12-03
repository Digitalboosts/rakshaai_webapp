// Shared date-range filtering for the admin list pages (Scanned Data, Promotional Messages).

export type DateFilterType = 'all' | 'today' | 'week' | 'month' | 'year' | 'custom';

export const DATE_FILTER_OPTIONS: { value: DateFilterType; label: string }[] = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
];

// YYYY-MM-DD in the admin's local timezone (toISOString would shift the day in IST)
export const toLocalISODate = (date: Date) => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
    return local.toISOString().split('T')[0];
};

export interface DateRange {
    start: Date;
    end: Date;
}

// Inclusive [start, end] boundaries for the selected filter, or null for "all time"
export const getDateRangeForFilter = (
    filter: DateFilterType,
    customStart: string,
    customEnd: string
): DateRange | null => {
    if (filter === 'all') return null;

    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    switch (filter) {
        case 'today':
            break;
        case 'week': {
            // Week starts on Monday
            const daysSinceMonday = (start.getDay() + 6) % 7;
            start.setDate(start.getDate() - daysSinceMonday);
            break;
        }
        case 'month':
            start.setDate(1);
            break;
        case 'year':
            start.setMonth(0, 1);
            break;
        case 'custom': {
            if (!customStart && !customEnd) return null;
            return {
                start: customStart ? new Date(`${customStart}T00:00:00`) : new Date(0),
                end: customEnd ? new Date(`${customEnd}T23:59:59.999`) : end
            };
        }
    }

    return { start, end };
};

// e.g. "Aug 1, 2026 → Aug 21, 2026"
export const formatDateRangeLabel = (range: DateRange) => {
    const day = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    return `${range.start.getTime() === 0 ? 'Earliest' : day(range.start)} → ${day(range.end)}`;
};
