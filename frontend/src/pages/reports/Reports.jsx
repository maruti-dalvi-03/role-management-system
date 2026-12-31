
import { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import {
  RefreshCw,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
} from "lucide-react";

import { getUserOverviewReport } from "../../features/reports/reportService";
import MainLayout from "../../layouts/MainLayout";
import { useTheme } from "../../context/ThemeContext";

const StatCard = ({ title, value, icon: Icon, description }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-gray-500 dark:text-slate-400">
        {title}
      </p>

      <div className="rounded-lg bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
        <Icon size={20} className="text-indigo-600 dark:text-indigo-400" />
      </div>
    </div>

    <p className="mt-4 text-2xl font-bold text-gray-900 dark:text-slate-100">
      {value ?? 0}
    </p>

    <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
      {description}
    </p>
  </div>
);

const Reports = () => {
  const { isDark } = useTheme();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUserOverviewReport();
      setReport(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const textColor = isDark ? "#CBD5E1" : "#64748B";
  const tooltipBackground = isDark ? "#1E293B" : "#FFFFFF";
  const tooltipBorder = isDark ? "#475569" : "#E5E7EB";
  const tooltipText = isDark ? "#F1F5F9" : "#1F2937";
  const chartBorder = isDark ? "#1E293B" : "#FFFFFF";
  const axisColor = isDark ? "#475569" : "#E2E8F0";

  const roleChartOption = {
    color: ["#6366F1", "#10B981", "#F59E0B", "#A855F7"],

    tooltip: {
      trigger: "item",
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: {
        color: tooltipText,
      },
      formatter: "{b}: {c} users ({d}%)",
    },

    legend: {
      bottom: 0,
      left: "center",
      textStyle: {
        color: textColor,
      },
    },

    series: [
      {
        name: "Users by Role",
        type: "pie",
        radius: ["48%", "72%"],
        center: ["50%", "45%"],
        avoidLabelOverlap: true,

        itemStyle: {
          borderRadius: 6,
          borderColor: chartBorder,
          borderWidth: 3,
        },

        label: {
          show: true,
          color: textColor,
          formatter: "{b}\n{d}%",
        },

        data: (report?.roleDistribution || []).map((item) => ({
          name: item.role,
          value: item.count,
        })),
      },
    ],
  };

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const registrationData = report?.registrationTrend || [];

  const registrationChartOption = {
    color: ["#6366F1"],

    tooltip: {
      trigger: "axis",
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: {
        color: tooltipText,
      },
    },

    grid: {
      left: 40,
      right: 20,
      top: 30,
      bottom: 45,
    },

    xAxis: {
      type: "category",
      boundaryGap: false,

      data: registrationData.map(
        (item) => `${monthNames[item.month - 1]} ${item.year}`
      ),

      axisLabel: {
        rotate: 30,
        color: textColor,
      },

      axisLine: {
        lineStyle: {
          color: axisColor,
        },
      },

      axisTick: {
        lineStyle: {
          color: axisColor,
        },
      },
    },

    yAxis: {
      type: "value",
      minInterval: 1,

      axisLabel: {
        color: textColor,
      },

      axisLine: {
        lineStyle: {
          color: axisColor,
        },
      },

      splitLine: {
        lineStyle: {
          color: axisColor,
        },
      },
    },

    series: [
      {
        name: "Registered Users",
        type: "line",
        smooth: true,
        data: registrationData.map((item) => item.count),
        symbolSize: 8,

        areaStyle: {
          opacity: 0.12,
        },
      },
    ],
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              Reports
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              User and role analytics
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-xl bg-gray-100 dark:bg-slate-800"
              />
            ))}
          </div>

          <div className="h-80 animate-pulse rounded-xl bg-gray-100 dark:bg-slate-800" />
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="rounded-xl border border-red-200 bg-white p-8 text-center dark:border-red-900/60 dark:bg-slate-800">
          <p className="font-medium text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            onClick={fetchReport}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </MainLayout>
    );
  }

  const overview = report?.overview || {};

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              Reports
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              Overview of users, roles, and registration activity.
            </p>
          </div>

          <button
            onClick={fetchReport}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Users"
            value={overview.totalUsers}
            icon={Users}
            description="All registered accounts"
          />

          <StatCard
            title="Active Users"
            value={overview.activeUsers}
            icon={UserCheck}
            description="Currently active accounts"
          />

          <StatCard
            title="Inactive Users"
            value={overview.inactiveUsers}
            icon={UserX}
            description="Deactivated accounts"
          />

          <StatCard
            title="Total Roles"
            value={overview.totalRoles}
            icon={ShieldCheck}
            description="Available system roles"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
              Users by Role
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              Distribution of users across roles
            </p>

            {report?.roleDistribution?.length ? (
              <ReactECharts
                option={roleChartOption}
                style={{ height: "320px", width: "100%" }}
                notMerge
                lazyUpdate
              />
            ) : (
              <div className="flex h-80 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                No role distribution data available.
              </div>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
              User Registration Trend
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              Monthly new user registrations
            </p>

            {registrationData.length ? (
              <ReactECharts
                option={registrationChartOption}
                style={{ height: "320px", width: "100%" }}
                notMerge
                lazyUpdate
              />
            ) : (
              <div className="flex h-80 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                No registration activity available yet.
              </div>
            )}
          </section>
        </div>
      </div>
    </MainLayout>
  );
};

export default Reports;
