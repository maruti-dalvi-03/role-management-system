
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import { getDashboardStats } from "../../features/dashboard/dashboardService";
import { useAuth } from "../../features/auth/authHooks";
import RoleDistributionChart from "../../components/common/RoleDistributionChart";

function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats?.totalUsers,
      icon: Users,
      color: "blue",
      permission: "users",
    },
    {
      title: "Active Users",
      value: stats?.activeUsers,
      icon: UserCheck,
      color: "green",
      permission: "users",
    },
    {
      title: "Inactive Users",
      value: stats?.inactiveUsers,
      icon: UserX,
      color: "orange",
      permission: "users",
    },
    {
      title: "Total Roles",
      value: stats?.totalRoles,
      icon: ShieldCheck,
      color: "purple",
      permission: "roles",
    },
  ];

  const visibleCards = cards.filter(
    (card) =>
      user?.role?.permissions?.[card.permission]?.view === true
  );

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  };

  return (
    <MainLayout>
      <div className="space-y-7">
        <PageHeader 
          title="Dashboard"
          description={`Welcome back, ${user?.name || "User"}. Here's your overview.`}
        />

        {/* Error Message */}
        {error && (
          <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <span>{error}</span>

            <button
              onClick={fetchDashboardStats}
              className="flex items-center gap-2 font-semibold transition hover:text-red-900 dark:hover:text-red-200"
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            {visibleCards.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {visibleCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-500 dark:text-slate-400">
                          {card.title}
                        </p>

                        <div
                          className={`rounded-xl p-3 ${colorClasses[card.color]}`}
                        >
                          <Icon size={21} />
                        </div>
                      </div>

                      <p className="mt-5 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {card.value ?? 0}
                      </p>

                      <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
                        Current overview
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Empty State */}
            {visibleCards.length === 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <p className="font-medium text-gray-700 dark:text-slate-200">
                  No organization statistics available.
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
                  Your dashboard information will appear here.
                </p>
              </div>
            )}

            {/* Role Distribution Chart */}
            {user?.role?.permissions?.users?.view === true &&
              stats?.roleDistribution && (
                <div className="grid grid-cols-1 gap-5">
                  <RoleDistributionChart
                    data={stats.roleDistribution}
                  />
                </div>
              )}
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Dashboard;
