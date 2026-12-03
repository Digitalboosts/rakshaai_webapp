'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AdminRouteGuard } from '@/components/AdminRouteGuard';
import { AdminNavbar, AdminSidebar } from '@/components/AdminNavigation';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  User,
  RefreshCw,
  ShieldAlert,
  ShoppingCart,
  Wallet,
  Tag,
  Calendar,
  Store,
  Repeat,
  Award,
  Clock,
  Mail,
  Phone,
  Cake,
  UserCircle,
  BadgeCheck,
  IdCard,
  LucideIcon,
} from 'lucide-react';
import {
  BehaviorProfile,
  BehaviorDashboardResponse,
  BEHAVIOUR_PROFILES_CACHE_KEY,
  BEHAVIOUR_FIELD_GROUPS,
  getAdminToken,
  formatDate,
  formatDateOnly,
  formatFieldValue,
  calculateAge,
  getDisplayName,
  getRiskLevel,
  getUnlistedFields,
  isMeaningful,
  titleCase,
} from '@/lib/userBehaviour';

const GROUP_ICONS: Record<string, LucideIcon> = {
  'Order Activity': ShoppingCart,
  'Spending & Payment': Wallet,
  'Category & Product Preferences': Tag,
  'Seasonal & Monthly Activity': Calendar,
  'Platform Distribution': Store,
  'Loyalty & Switching': Repeat,
  'Fraud & Risk Signals': ShieldAlert,
  'Behaviour Scores': Award,
  'Timestamps': Clock,
};

export default function AdminUserBehaviourDetailPage() {
  const params = useParams<{ userId: string }>();
  const router = useRouter();
  const userId = decodeURIComponent(params.userId);

  const [profile, setProfile] = useState<BehaviorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFromNetwork = useCallback(async () => {
    const token = getAdminToken();
    if (!token) {
      setError('Admin session not found. Please log in again.');
      setLoading(false);
      return;
    }
    try {
      const res = await fetch('/api/admin/user-behaviour', {
        cache: 'no-store',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data: BehaviorDashboardResponse | { error?: string } = await res.json();
      if (!res.ok) {
        setError((data as { error?: string }).error || 'Failed to load user behaviour data');
        return;
      }
      const list = (data as BehaviorDashboardResponse).behavior_profiles ?? [];
      sessionStorage.setItem(BEHAVIOUR_PROFILES_CACHE_KEY, JSON.stringify(list));
      const found = list.find((p) => p.user_id === userId);
      if (!found) {
        setError(`No behaviour profile found for ${userId}`);
        return;
      }
      setProfile(found);
    } catch {
      setError('Network error. Could not reach the server.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    // Prefer the list page's cache — avoids a second API call when navigating from there.
    try {
      const cached = sessionStorage.getItem(BEHAVIOUR_PROFILES_CACHE_KEY);
      if (cached) {
        const list: BehaviorProfile[] = JSON.parse(cached);
        const found = list.find((p) => p.user_id === userId);
        if (found) {
          setProfile(found);
          setLoading(false);
          return;
        }
      }
    } catch {
      // fall through to network fetch
    }
    loadFromNetwork();
  }, [userId, loadFromNetwork]);

  const fraudScore = profile?.fraud_score ?? 0;
  const riskInfo = getRiskLevel(fraudScore);
  const unlistedFields = profile ? getUnlistedFields(profile) : [];

  const info = profile?.user_info;
  const age = calculateAge(info?.birth_date);
  const personalFields: { label: string; value: string; icon: LucideIcon }[] = [
    { label: 'Full Name', value: info?.full_name || '—', icon: UserCircle },
    { label: 'User ID', value: profile?.user_id ?? '—', icon: IdCard },
    { label: 'Email', value: info?.email || '—', icon: Mail },
    { label: 'Phone', value: info?.phone || '—', icon: Phone },
    {
      label: 'Date of Birth',
      value: info?.birth_date ? `${formatDateOnly(info.birth_date)}${age !== null ? ` (${age} yrs)` : ''}` : '—',
      icon: Cake,
    },
    { label: 'Gender', value: titleCase(info?.gender) || '—', icon: User },
    { label: 'Member Since', value: info?.created_at ? formatDate(info.created_at) : '—', icon: Clock },
  ];

  return (
    <AdminRouteGuard>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
        <AdminSidebar currentPage="user-behaviour" />

        <div className="flex-1 flex flex-col md:ml-60">
          <AdminNavbar currentPage="User Behaviour" />

          <main className="flex-1 overflow-auto pt-14">
            <div className="p-6 space-y-5 max-w-7xl mx-auto">
              <button
                onClick={() => router.push('/admin/user-behaviour')}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to User Behaviour
              </button>

              {loading && (
                <Card className="p-12 text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <RefreshCw className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Loading profile...</h3>
                </Card>
              )}

              {!loading && error && (
                <Card className="p-12 text-center">
                  <ShieldAlert className="h-12 w-12 text-red-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{error}</h3>
                  <button onClick={loadFromNetwork} className="text-sm text-indigo-600 underline">
                    Try again
                  </button>
                </Card>
              )}

              {!loading && !error && profile && (
                <>
                  {/* Profile Header */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-sm ${
                          riskInfo.level === 'safe'
                            ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-600 dark:from-emerald-900/40 dark:to-emerald-800/40 dark:text-emerald-400'
                            : riskInfo.level === 'caution'
                            ? 'bg-gradient-to-br from-yellow-100 to-yellow-200 text-yellow-600 dark:from-yellow-900/40 dark:to-yellow-800/40 dark:text-yellow-400'
                            : 'bg-gradient-to-br from-red-100 to-red-200 text-red-600 dark:from-red-900/40 dark:to-red-800/40 dark:text-red-400'
                        }`}
                      >
                        <User className="h-7 w-7" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight truncate">
                            {getDisplayName(profile)}
                          </p>
                          {info?.is_email_verified && (
                            <BadgeCheck className="h-5 w-5 flex-shrink-0 text-emerald-500" aria-label="Email verified" />
                          )}
                        </div>
                        <p className="font-mono text-sm font-semibold text-gray-600 dark:text-gray-300">
                          {profile.user_id}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Created {formatDate(profile.created_at)} • Updated {formatDate(profile.updated_at)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {profile.high_return_rate === true && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-xs font-semibold text-yellow-700 dark:text-yellow-300">
                          High Return Rate
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm ${
                          riskInfo.level === 'safe'
                            ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 dark:from-emerald-900/40 dark:to-emerald-800/40 dark:text-emerald-300'
                            : riskInfo.level === 'caution'
                            ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 dark:from-yellow-900/40 dark:to-yellow-800/40 dark:text-yellow-300'
                            : 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 dark:from-red-900/40 dark:to-red-800/40 dark:text-red-300'
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-2 ${
                            riskInfo.level === 'safe' ? 'bg-emerald-500' : riskInfo.level === 'caution' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                        ></div>
                        {riskInfo.label} • {fraudScore}/100
                      </span>
                    </div>
                  </motion.div>

                  {/* Personal Information */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-4">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center">
                          <UserCircle className="w-3.5 h-3.5 mr-2" />
                          Personal Information
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              info?.is_email_verified
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            }`}
                          >
                            {info?.is_email_verified ? 'Email Verified' : 'Email Unverified'}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              info?.is_active
                                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                            }`}
                          >
                            {info?.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </div>

                      {info ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {personalFields.map((field) => {
                            const Icon = field.icon;
                            return (
                              <div key={field.label} className="flex items-start gap-2.5 min-w-0">
                                <Icon className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                                <div className="min-w-0">
                                  <div className="text-xs text-gray-500 dark:text-gray-400">{field.label}</div>
                                  <div
                                    className={`text-sm truncate ${
                                      field.value === '—'
                                        ? 'font-normal text-gray-400 dark:text-gray-600'
                                        : 'font-semibold text-gray-900 dark:text-white'
                                    }`}
                                    title={field.value}
                                  >
                                    {field.value}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          No account details returned for this profile.
                        </p>
                      )}
                    </Card>
                  </motion.div>

                  {/* Field Groups */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {BEHAVIOUR_FIELD_GROUPS.map((group, idx) => {
                      const Icon = GROUP_ICONS[group.title] ?? Tag;
                      return (
                        <motion.div
                          key={group.title}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.03 }}
                        >
                          <Card className="p-4 h-full">
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center mb-2">
                              <Icon className="w-3.5 h-3.5 mr-2" />
                              {group.title}
                            </span>
                            <div className="divide-y divide-gray-100 dark:divide-gray-800">
                              {group.fields.map((field) => {
                                const raw = profile[field.key];
                                const meaningful = isMeaningful(raw);
                                return (
                                  <div key={field.key} className="flex items-center justify-between gap-3 py-1.5">
                                    <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{field.label}</span>
                                    <span
                                      className={`text-sm truncate max-w-[55%] text-right ${
                                        meaningful
                                          ? 'font-semibold text-gray-900 dark:text-white'
                                          : 'font-normal text-gray-400 dark:text-gray-600'
                                      }`}
                                    >
                                      {formatFieldValue(raw, field.type)}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </Card>
                        </motion.div>
                      );
                    })}

                    {unlistedFields.length > 0 && (
                      <Card className="p-4 h-full md:col-span-2 xl:col-span-3">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center mb-2">
                          <Tag className="w-3.5 h-3.5 mr-2" />
                          Other Details
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 divide-y sm:divide-y-0 divide-gray-100 dark:divide-gray-800">
                          {unlistedFields.map((field) => {
                            const raw = profile[field.key];
                            const meaningful = isMeaningful(raw);
                            return (
                              <div key={field.key} className="flex items-center justify-between gap-3 py-1.5">
                                <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{field.label}</span>
                                <span
                                  className={`text-sm truncate max-w-[55%] text-right ${
                                    meaningful
                                      ? 'font-semibold text-gray-900 dark:text-white'
                                      : 'font-normal text-gray-400 dark:text-gray-600'
                                  }`}
                                >
                                  {formatFieldValue(raw)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </Card>
                    )}
                  </div>
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    </AdminRouteGuard>
  );
}
