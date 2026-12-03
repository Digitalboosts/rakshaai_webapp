'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AdminRouteGuard } from '@/components/AdminRouteGuard';
import { AdminNavbar, AdminSidebar } from '@/components/AdminNavigation';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import {
  Users,
  User,
  Search,
  RefreshCw,
  Download,
  XCircle,
  ChevronRight,
  ShieldAlert,
  Mail,
  Phone,
  BadgeCheck,
} from 'lucide-react';
import {
  BehaviorProfile,
  BehaviorDashboardResponse,
  BEHAVIOUR_PROFILES_CACHE_KEY,
  getAdminToken,
  formatDate,
  formatCategories,
  getDisplayName,
  getRiskLevel,
} from '@/lib/userBehaviour';

export default function AdminUserBehaviourPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<BehaviorProfile[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const loadProfiles = useCallback(async (force: boolean = false) => {
    const token = getAdminToken();
    if (!token) {
      setFetchError('Admin session not found. Please log in again.');
      setLoading(false);
      return;
    }
    if (force) setRefreshing(true);
    else setLoading(true);
    setFetchError('');
    try {
      const res = await fetch('/api/admin/user-behaviour', {
        cache: 'no-store',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data: BehaviorDashboardResponse | { error?: string } = await res.json();
      if (!res.ok) {
        setFetchError((data as { error?: string }).error || 'Failed to load user behaviour data');
        return;
      }
      const payload = data as BehaviorDashboardResponse;
      const list = payload.behavior_profiles ?? [];
      setProfiles(list);
      setTotalCount(payload.total ?? list.length);
      // Cache so the detail page can open instantly without a second API call.
      sessionStorage.setItem(BEHAVIOUR_PROFILES_CACHE_KEY, JSON.stringify(list));
    } catch {
      setFetchError('Network error. Could not reach the server.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Fires once on mount — single API call, no polling.
  useEffect(() => {
    loadProfiles(false);
  }, [loadProfiles]);

  const openProfile = (userId: string) => {
    router.push(`/admin/user-behaviour/${encodeURIComponent(userId)}`);
  };

  const filteredProfiles = profiles.filter((p) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return [
      p.user_id,
      p.user_info?.full_name,
      p.user_info?.email,
      p.user_info?.phone,
    ].some((field) => field?.toLowerCase().includes(q));
  });

  const filterStats = {
    total: filteredProfiles.length,
    highRisk: filteredProfiles.filter((p) => (p.fraud_score ?? 0) >= 60).length,
    highReturnRate: filteredProfiles.filter((p) => p.high_return_rate === true).length,
    avgFraudScore: filteredProfiles.length > 0
      ? Math.round(filteredProfiles.reduce((acc, p) => acc + (p.fraud_score ?? 0), 0) / filteredProfiles.length)
      : 0,
  };

  const exportAllData = () => {
    if (filteredProfiles.length === 0) {
      alert('No data available to export.');
      return;
    }
    const blob = new Blob([JSON.stringify(filteredProfiles, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin-user-behaviour-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AdminRouteGuard>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
        <AdminSidebar currentPage="user-behaviour" />

        <div className="flex-1 flex flex-col md:ml-60">
          <AdminNavbar currentPage="User Behaviour" />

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
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                      User Behaviour
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Shopping behaviour and fraud-risk profiles derived from order history
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => loadProfiles(true)}
                    disabled={refreshing}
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

              {/* Premium Stats Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-between py-3 px-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
              >
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {loading ? '-' : totalCount}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Profiles</div>
                  </div>
                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {filterStats.total}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Filtered</div>
                  </div>
                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600 dark:text-red-400">
                      {filterStats.highRisk}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">High Risk</div>
                  </div>
                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                      {filterStats.highReturnRate}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">High Return Rate</div>
                  </div>
                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      {filterStats.avgFraudScore}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Avg Fraud Score</div>
                  </div>
                </div>
              </motion.div>

              {/* Premium Search */}
              <Card className="p-5 mb-5 border-0 shadow-lg bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 w-4 h-4 transition-colors duration-200" />
                  <input
                    type="text"
                    placeholder="Search by name, user ID, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-24 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400 text-sm font-medium shadow-sm hover:shadow-md"
                  />
                  {searchTerm && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                        {filteredProfiles.length} found
                      </div>
                      <button
                        onClick={() => setSearchTerm('')}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </div>
                  )}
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
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Loading user behaviour data...</h3>
                  <p className="text-gray-500 dark:text-gray-400">Please wait while we fetch the latest profiles</p>
                </Card>
              )}

              {/* Fetch error */}
              {!loading && fetchError && (
                <Card className="p-12 text-center">
                  <ShieldAlert className="h-12 w-12 text-red-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{fetchError}</h3>
                  <button onClick={() => loadProfiles(true)} className="text-sm text-indigo-600 underline">
                    Try again
                  </button>
                </Card>
              )}

              {/* Behaviour Profiles List */}
              {!loading && !fetchError && (
                <div>
                  {filteredProfiles.length === 0 ? (
                    <Card className="p-12 text-center">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No behaviour profiles found</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        {searchTerm ? 'Try adjusting your search terms' : 'No user behaviour profiles match the current filters'}
                      </p>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      {filteredProfiles.map((profile) => {
                        const fraudScore = profile.fraud_score ?? 0;
                        const riskInfo = getRiskLevel(fraudScore);

                        const info = profile.user_info;
                        const displayName = getDisplayName(profile);
                        const categories = formatCategories(profile.favorite_category);

                        const subtitleParts = [
                          `${profile.total_orders ?? 0} orders`,
                          categories || null,
                          profile.last_order_at ? `Last order ${formatDate(profile.last_order_at)}` : null,
                        ].filter(Boolean);

                        return (
                          <div
                            key={profile.user_id}
                            onClick={() => openProfile(profile.user_id)}
                            className="group border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/80 hover:border-gray-300 dark:hover:border-gray-600 cursor-pointer"
                          >
                            <div className="p-4 hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-all duration-200">
                              <div className="flex items-start gap-3">
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                  <div
                                    className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-all duration-200 group-hover:scale-105 ${
                                      riskInfo.level === 'safe'
                                        ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-600 dark:from-emerald-900/40 dark:to-emerald-800/40 dark:text-emerald-400'
                                        : riskInfo.level === 'caution'
                                        ? 'bg-gradient-to-br from-yellow-100 to-yellow-200 text-yellow-600 dark:from-yellow-900/40 dark:to-yellow-800/40 dark:text-yellow-400'
                                        : 'bg-gradient-to-br from-red-100 to-red-200 text-red-600 dark:from-red-900/40 dark:to-red-800/40 dark:text-red-400'
                                    }`}
                                  >
                                    <User className="h-5 w-5" />
                                  </div>

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        BEHAVIOUR PROFILE
                                      </span>
                                      {profile.high_return_rate === true && (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-yellow-100 dark:bg-yellow-900/30 text-xs font-medium text-yellow-700 dark:text-yellow-300">
                                          High Return Rate
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2 mb-1 min-w-0">
                                      <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight truncate">
                                        {displayName}
                                      </span>
                                      {info?.is_email_verified && (
                                        <BadgeCheck className="h-4 w-4 flex-shrink-0 text-emerald-500" aria-label="Email verified" />
                                      )}
                                      {info?.is_active === false && (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400">
                                          Inactive
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 text-xs text-gray-500 dark:text-gray-400">
                                      <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">
                                        {profile.user_id}
                                      </span>
                                      {info?.email && (
                                        <span className="flex items-center gap-1 truncate">
                                          <Mail className="h-3 w-3 flex-shrink-0" />
                                          {info.email}
                                        </span>
                                      )}
                                      {info?.phone && (
                                        <span className="flex items-center gap-1">
                                          <Phone className="h-3 w-3 flex-shrink-0" />
                                          {info.phone}
                                        </span>
                                      )}
                                    </div>

                                    <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                      {subtitleParts.join(' • ')}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <div className="text-right hidden sm:block">
                                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                      {formatDate(profile.updated_at ?? profile.created_at)}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm ${
                                          riskInfo.level === 'safe'
                                            ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 dark:from-emerald-900/40 dark:to-emerald-800/40 dark:text-emerald-300'
                                            : riskInfo.level === 'caution'
                                            ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 dark:from-yellow-900/40 dark:to-yellow-800/40 dark:text-yellow-300'
                                            : 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 dark:from-red-900/40 dark:to-red-800/40 dark:text-red-300'
                                        }`}
                                      >
                                        <div
                                          className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                            riskInfo.level === 'safe'
                                              ? 'bg-emerald-500'
                                              : riskInfo.level === 'caution'
                                              ? 'bg-yellow-500'
                                              : 'bg-red-500'
                                          }`}
                                        ></div>
                                        {riskInfo.label}
                                      </span>
                                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                                        {fraudScore}/100
                                      </div>
                                    </div>
                                  </div>

                                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-0.5 transition-transform duration-200" />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </AdminRouteGuard>
  );
}
