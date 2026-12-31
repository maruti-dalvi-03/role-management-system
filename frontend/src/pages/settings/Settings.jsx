
import { useState } from "react";
import { Settings as SettingsIcon, Save, Info, Palette } from "lucide-react";
import { useAuth } from "../../features/auth/authHooks";
import MainLayout from "../../layouts/MainLayout";

const Settings = () => {
  const { user } = useAuth();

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

  return (
    <MainLayout>
        <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage application preferences and system information.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2.5">
              <SettingsIcon size={20} className="text-indigo-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                General Settings
              </h2>
              <p className="text-sm text-gray-500">
                Basic application information
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Application Name
              </label>
              <input
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5">
              <Info size={20} className="text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                System Information
              </h2>
              <p className="text-sm text-gray-500">
                Current application details
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            <div className="flex justify-between py-3 text-sm">
              <span className="text-gray-500">Application</span>
              <span className="font-medium text-gray-900">
                {appName}
              </span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-gray-500">Version</span>
              <span className="font-medium text-gray-900">1.0.0</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-gray-500">Environment</span>
              <span className="font-medium text-gray-900">
                {import.meta.env.MODE}
              </span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-gray-500">Logged-in User</span>
              <span className="font-medium text-gray-900">
                {user?.name || "Administrator"}
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-50 p-2.5">
              <Palette size={20} className="text-purple-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                Appearance
              </h2>
              <p className="text-sm text-gray-500">
                Current application theme
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-700">
            Light Theme is currently enabled. Theme switching will be
            available in the appearance implementation milestone.
          </p>
        </section>

        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="text-sm font-medium text-green-600">
              Settings saved successfully.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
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
