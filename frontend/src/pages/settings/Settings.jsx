
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Save,
  Info,
  Palette,
  Sun,
  Moon,
} from "lucide-react";

import { useAuth } from "../../features/auth/authHooks";
import { useTheme } from "../../context/ThemeContext";
import MainLayout from "../../layouts/MainLayout";

const Settings = () => {
  const { user } = useAuth();
  const { theme } = useTheme();

  const [appName, setAppName] = useState("Role Management System");
  const [description, setDescription] = useState(
    "Manage users, roles, and access permissions."
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const isDark = theme === "dark";

  return (
    <MainLayout>
      <div className="space-y-6">

        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
            Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            Manage application preferences and system information.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">

          {/* General Settings */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-indigo-50 p-2.5 dark:bg-indigo-500/15">
                <SettingsIcon
                  size={20}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900 dark:text-slate-100">
                  General Settings
                </h2>

                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Basic application information
                </p>
              </div>
            </div>

            <div className="space-y-4">

              {/* Application Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
                  Application Name
                </label>

                <input
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-900/40"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-900/40"
                />
              </div>
            </div>
          </section>

          {/* System Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2.5 dark:bg-blue-500/15">
                <Info
                  size={20}
                  className="text-blue-600 dark:text-blue-400"
                />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900 dark:text-slate-100">
                  System Information
                </h2>

                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Current application details
                </p>
              </div>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-slate-700">

              <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span className="text-gray-500 dark:text-slate-400">
                  Application
                </span>

                <span className="font-medium text-gray-900 dark:text-slate-100">
                  {appName}
                </span>
              </div>

              <div className="flex justify-between py-3 text-sm">
                <span className="text-gray-500 dark:text-slate-400">
                  Version
                </span>

                <span className="font-medium text-gray-900 dark:text-slate-100">
                  1.0.0
                </span>
              </div>

              <div className="flex justify-between py-3 text-sm">
                <span className="text-gray-500 dark:text-slate-400">
                  Environment
                </span>

                <span className="font-medium capitalize text-gray-900 dark:text-slate-100">
                  {import.meta.env.MODE}
                </span>
              </div>

              <div className="flex justify-between py-3 text-sm">
                <span className="text-gray-500 dark:text-slate-400">
                  Logged-in User
                </span>

                <span className="font-medium text-gray-900 dark:text-slate-100">
                  {user?.name || "Administrator"}
                </span>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-50 p-2.5 dark:bg-purple-500/15">
                <Palette
                  size={20}
                  className="text-purple-600 dark:text-purple-400"
                />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900 dark:text-slate-100">
                  Appearance
                </h2>

                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Current application theme
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              {isDark ? (
                <Moon
                  size={20}
                  className="text-indigo-500 dark:text-indigo-400"
                />
              ) : (
                <Sun
                  size={20}
                  className="text-amber-500"
                />
              )}

              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-slate-100">
                  {isDark ? "Dark Theme" : "Light Theme"}
                </p>

                <p className="text-xs text-gray-500 dark:text-slate-400">
                  Manage your theme using the appearance toggle in the navigation bar.
                </p>
              </div>

              <span className="ml-auto rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                Active
              </span>
            </div>
          </section>

          {/* Save Settings */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            {saved && (
              <span className="text-sm font-medium text-green-600 dark:text-emerald-400">
                Settings saved successfully.
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
            >
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
};

export default Settings;
