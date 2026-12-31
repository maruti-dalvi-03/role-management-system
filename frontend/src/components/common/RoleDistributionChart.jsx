
import ReactECharts from "echarts-for-react";
import { useTheme } from "../../context/ThemeContext";

function RoleDistributionChart({ data = [] }) {
  const { isDark } = useTheme();

  const option = {
    color: ["#6366F1", "#10B981", "#F59E0B", "#A855F7"],

    tooltip: {
      trigger: "item",
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderColor: isDark ? "#475569" : "#E5E7EB",
      textStyle: {
        color: isDark ? "#F1F5F9" : "#1F2937",
      },
      formatter: "{b}: {c} users ({d}%)",
    },

    legend: {
      bottom: 0,
      left: "center",
      itemGap: 24,
      textStyle: {
        color: isDark ? "#CBD5E1" : "#64748B",
        fontSize: 13,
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
          borderRadius: 8,
          borderColor: isDark ? "#1E293B" : "#FFFFFF",
          borderWidth: 3,
        },

        label: {
          show: true,
          color: isDark ? "#E2E8F0" : "#475569",
          fontSize: 12,
          fontWeight: 600,
          formatter: "{d}%",
        },

        labelLine: {
          lineStyle: {
            color: isDark ? "#64748B" : "#CBD5E1",
          },
        },

        emphasis: {
          scale: true,
          scaleSize: 8,
          itemStyle: {
            shadowBlur: 12,
            shadowColor: "rgba(0, 0, 0, 0.12)",
          },
        },

        data: data.map((item) => ({
          name: item.role,
          value: item.count,
        })),
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
          User Distribution by Role
        </h2>

        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          Overview of users across different roles.
        </p>
      </div>

      {data.length > 0 ? (
        <ReactECharts
          option={option}
          style={{
            height: "340px",
            width: "100%",
          }}
          notMerge
          lazyUpdate
        />
      ) : (
        <div className="flex h-80 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
          No role distribution data available.
        </div>
      )}
    </div>
  );
}

export default RoleDistributionChart;
