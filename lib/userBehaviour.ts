// Shared types/helpers for the admin "User Behaviour" list + detail pages.

// Account details the backend nests under `user_info` on every behaviour profile.
export interface BehaviorUserInfo {
  id?: number;
  user_id?: string;
  full_name?: string;
  email?: string;
  phone?: string;
  birth_date?: string | null;
  gender?: string;
  is_email_verified?: boolean;
  is_active?: boolean;
  created_at?: string;
}

export interface BehaviorProfile {
  user_id: string;
  user_info?: BehaviorUserInfo;
  fraud_score?: number;
  high_return_rate?: boolean;
  total_orders?: number;
  // The backend returns an array of categories; older payloads sent a single string.
  favorite_category?: string | string[];
  last_order_at?: string | null;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface BehaviorDashboardResponse {
  success: boolean;
  total: number;
  page: number;
  page_size: number;
  filters?: {
    search?: string;
    full_name?: string;
    email?: string;
    phone?: string;
  };
  behavior_profiles: BehaviorProfile[];
}

export const BEHAVIOUR_PROFILES_CACHE_KEY = 'rakshaai_admin_behaviour_profiles';

export function getAdminToken(): string | null {
  try {
    const raw = localStorage.getItem('rakshaai_admin_auth');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.accessToken ?? null;
  } catch {
    return null;
  }
}

export function formatDate(dateString?: string | null) {
  if (!dateString) return 'Unknown';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return 'Unknown';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Date without the time portion — for birth dates and other day-precision fields.
export function formatDateOnly(dateString?: string | null) {
  if (!dateString) return 'Unknown';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return 'Unknown';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function calculateAge(birthDate?: string | null): number | null {
  if (!birthDate) return null;
  const dob = new Date(birthDate);
  if (isNaN(dob.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) age -= 1;
  return age >= 0 && age < 150 ? age : null;
}

export function titleCase(value?: string | null): string {
  if (!value) return '';
  return value.replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

// Falls back to the user id when the account has no name on file.
export function getDisplayName(profile: BehaviorProfile): string {
  return profile.user_info?.full_name?.trim() || profile.user_id;
}

// Categories arrive as an array; render them as a readable list.
export function formatCategories(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value.filter(Boolean).join(', ');
  return value ?? '';
}

export function formatCurrency(value: number) {
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export function formatNumber(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export function getRiskLevel(fraudScore: number) {
  if (fraudScore >= 60) return { level: 'risky' as const, label: 'High Risk' };
  if (fraudScore >= 30) return { level: 'caution' as const, label: 'Medium Risk' };
  return { level: 'safe' as const, label: 'Low Risk' };
}

type FieldType = 'currency' | 'percent' | 'date' | 'dateonly' | 'boolean' | 'number' | 'text';

interface FieldDef {
  key: string;
  label: string;
  type?: FieldType;
}

interface FieldGroupDef {
  title: string;
  fields: FieldDef[];
}

// Every field returned by auth/behavior/dashboard/, grouped for the detail page.
export const BEHAVIOUR_FIELD_GROUPS: FieldGroupDef[] = [
  {
    title: 'Order Activity',
    fields: [
      { key: 'total_orders', label: 'Total Orders' },
      { key: 'completed_orders', label: 'Completed Orders' },
      { key: 'cancelled_orders', label: 'Cancelled Orders' },
      { key: 'returned_orders', label: 'Returned Orders' },
      { key: 'avg_items_per_order', label: 'Avg Items / Order' },
      { key: 'days_between_orders', label: 'Days Between Orders' },
      { key: 'orders_last_30_days', label: 'Orders (Last 30 Days)' },
      { key: 'orders_last_90_days', label: 'Orders (Last 90 Days)' },
      { key: 'orders_last_year', label: 'Orders (Last Year)' },
      { key: 'weekend_orders', label: 'Weekend Orders' },
      { key: 'weekday_orders', label: 'Weekday Orders' },
      { key: 'night_orders', label: 'Night Orders' },
      { key: 'morning_orders', label: 'Morning Orders' },
      { key: 'last_order_at', label: 'Last Order At', type: 'date' },
    ],
  },
  {
    title: 'Spending & Payment',
    fields: [
      { key: 'total_spent', label: 'Total Spent', type: 'currency' },
      { key: 'average_order_value', label: 'Avg Order Value', type: 'currency' },
      { key: 'highest_order_value', label: 'Highest Order Value', type: 'currency' },
      { key: 'lowest_order_value', label: 'Lowest Order Value', type: 'currency' },
      { key: 'cod_orders', label: 'COD Orders' },
      { key: 'prepaid_orders', label: 'Prepaid Orders' },
      { key: 'upi_orders', label: 'UPI Orders' },
      { key: 'card_orders', label: 'Card Orders' },
      { key: 'wallet_orders', label: 'Wallet Orders' },
      { key: 'cod_percentage', label: 'COD Percentage', type: 'percent' },
      { key: 'prepaid_percentage', label: 'Prepaid Percentage', type: 'percent' },
      { key: 'avg_discount_percent', label: 'Avg Discount', type: 'percent' },
      { key: 'coupon_usage_count', label: 'Coupon Usage' },
      { key: 'giftcard_usage_count', label: 'Giftcard Usage' },
    ],
  },
  {
    title: 'Category & Product Preferences',
    fields: [
      { key: 'favorite_category', label: 'Favorite Category' },
      { key: 'second_favorite_category', label: '2nd Favorite Category' },
      { key: 'favorite_brand', label: 'Favorite Brand' },
      { key: 'favorite_price_range', label: 'Favorite Price Range' },
      { key: 'favorite_color', label: 'Favorite Color' },
      { key: 'favorite_size', label: 'Favorite Size' },
      { key: 'shirts_count', label: 'Shirts' },
      { key: 'jeans_count', label: 'Jeans' },
      { key: 'shoes_count', label: 'Shoes' },
      { key: 'electronics_count', label: 'Electronics' },
      { key: 'beauty_count', label: 'Beauty' },
      { key: 'grocery_count', label: 'Grocery' },
    ],
  },
  {
    title: 'Seasonal & Monthly Activity',
    fields: [
      { key: 'january_orders', label: 'January' },
      { key: 'february_orders', label: 'February' },
      { key: 'march_orders', label: 'March' },
      { key: 'april_orders', label: 'April' },
      { key: 'may_orders', label: 'May' },
      { key: 'june_orders', label: 'June' },
      { key: 'july_orders', label: 'July' },
      { key: 'august_orders', label: 'August' },
      { key: 'september_orders', label: 'September' },
      { key: 'october_orders', label: 'October' },
      { key: 'november_orders', label: 'November' },
      { key: 'december_orders', label: 'December' },
      { key: 'festival_orders', label: 'Festival Orders' },
      { key: 'summer_orders', label: 'Summer Orders' },
      { key: 'winter_orders', label: 'Winter Orders' },
    ],
  },
  {
    title: 'Platform Distribution',
    fields: [
      { key: 'amazon_orders', label: 'Amazon' },
      { key: 'myntra_orders', label: 'Myntra' },
      { key: 'flipkart_orders', label: 'Flipkart' },
      { key: 'ajio_orders', label: 'Ajio' },
      { key: 'nykaa_orders', label: 'Nykaa' },
      { key: 'meesho_orders', label: 'Meesho' },
    ],
  },
  {
    title: 'Loyalty & Switching',
    fields: [
      { key: 'repeat_brand_ratio', label: 'Repeat Brand Ratio' },
      { key: 'repeat_merchant_ratio', label: 'Repeat Merchant Ratio' },
      { key: 'brand_switch_ratio', label: 'Brand Switch Ratio' },
    ],
  },
  {
    title: 'Fraud & Risk Signals',
    fields: [
      { key: 'fraud_score', label: 'Fraud Score' },
      { key: 'high_return_rate', label: 'High Return Rate', type: 'boolean' },
      { key: 'cancel_after_cod', label: 'Cancel After COD' },
    ],
  },
  {
    title: 'Behaviour Scores',
    fields: [
      { key: 'fashion_score', label: 'Fashion Score' },
      { key: 'electronics_score', label: 'Electronics Score' },
      { key: 'luxury_score', label: 'Luxury Score' },
      { key: 'budget_shopper_score', label: 'Budget Shopper Score' },
      { key: 'impulse_buy_score', label: 'Impulse Buy Score' },
      { key: 'planned_purchase_score', label: 'Planned Purchase Score' },
    ],
  },
  {
    title: 'Timestamps',
    fields: [
      { key: 'created_at', label: 'Created At', type: 'date' },
      { key: 'updated_at', label: 'Updated At', type: 'date' },
    ],
  },
];

export function isMeaningful(value: unknown): boolean {
  if (value === null || value === undefined || value === '') return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'number') return value !== 0;
  if (typeof value === 'boolean') return value === true;
  return true;
}

export function formatFieldValue(value: unknown, type?: FieldType): string {
  if (value === null || value === undefined || value === '') return '—';
  if (Array.isArray(value)) return value.length > 0 ? value.map(String).join(', ') : '—';
  if (type === 'boolean' || typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (type === 'date') return formatDate(String(value));
  if (type === 'dateonly') return formatDateOnly(String(value));
  if (type === 'currency' && typeof value === 'number') return formatCurrency(value);
  if (type === 'percent' && typeof value === 'number') return `${formatNumber(value)}%`;
  if (typeof value === 'number') return formatNumber(value);
  return String(value);
}

const KNOWN_FIELD_KEYS = new Set(
  BEHAVIOUR_FIELD_GROUPS.flatMap((g) => g.fields.map((f) => f.key))
);

// Any keys the backend returns that aren't in the curated groups above (e.g. future additions).
export function getUnlistedFields(profile: BehaviorProfile): FieldDef[] {
  return Object.keys(profile)
    .filter((key) => key !== 'user_id' && !KNOWN_FIELD_KEYS.has(key))
    // Nested objects (e.g. user_info) get their own dedicated sections.
    .filter((key) => {
      const value = profile[key];
      return !(value !== null && typeof value === 'object' && !Array.isArray(value));
    })
    .map((key) => ({ key, label: key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) }));
}
