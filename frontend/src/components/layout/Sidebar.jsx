
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Shield,
  BarChart3,
  Settings,
  UserCircle,
  X,
} from "lucide-react";

import { useAuth } from "../../features/auth/authHooks";
import Logo from "../common/Logo";

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    module: "dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "User Management",
    path: "/users",
    module: "users",
    icon: Users,
  },
  {
    label: "Role Management",
    path: "/roles",
    module: "roles",
    icon: Shield,
  },
  {
    label: "Reports",
    path: "/reports",
    module: "reports",
    icon: BarChart3,
  },
  {
    label: "Settings",
    path: "/settings",
    module: "settings",
    icon: Settings,
  },
  {
    label: "My Profile",
    path: "/profile",
    module: "profile",
    icon: UserCircle,
  },
];

function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-700 dark:bg-slate-900 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6 dark:border-slate-700">
          <Logo />

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation
              .filter(
                (item) =>
                  user?.role?.permissions?.[item.module]?.view === true
              )
              .map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} />
                    {item.label}
                  </NavLink>
                );
              })}
          </nav>
        </div>

        {/* Logged-in user */}
        <div className="mt-auto border-t border-slate-100 p-4 dark:border-slate-700">
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {user?.name}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {user?.role?.name}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
