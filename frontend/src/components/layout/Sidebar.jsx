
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
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <Logo />

          <button
            onClick={onClose}
            className="text-slate-500 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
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
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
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

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="truncate text-sm font-semibold text-slate-800">
              {user?.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {user?.role?.name}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
