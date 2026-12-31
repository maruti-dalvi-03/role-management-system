
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
  Save,
  RefreshCw,
} from "lucide-react";

import { useAuth, useAppDispatch } from "../../features/auth/authHooks";
import { setUser } from "../../features/auth/authSlice";
import {
  getMyProfile,
  updateMyProfile,
} from "../../features/profile/profileService";
import MainLayout from "../../layouts/MainLayout";

const Profile = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyProfile();
      const currentProfile = data.user;

      setProfile(currentProfile);

      setFormData({
        name: currentProfile.name || "",
        email: currentProfile.email || "",
        password: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
      };

      if (formData.password.trim()) {
        payload.password = formData.password;
      }

      const data = await updateMyProfile(payload);
      const updatedProfile = data.user;

      setProfile(updatedProfile);

      setFormData({
        name: updatedProfile.name,
        email: updatedProfile.email,
        password: "",
      });

      // Preserve existing role permissions in Redux
      dispatch(
        setUser({
          ...user,
          name: updatedProfile.name,
          email: updatedProfile.email,
        })
      );

      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <MainLayout>
        <div className="animate-pulse space-y-5">
          <div className="h-8 w-48 rounded bg-gray-200 dark:bg-slate-700" />
          <div className="h-64 rounded-xl bg-gray-100 dark:bg-slate-800" />
          <div className="h-72 rounded-xl bg-gray-100 dark:bg-slate-800" />
        </div>
      </MainLayout>
    );
  }

  // Error state
  if (!profile) {
    return (
      <MainLayout>
        <div className="rounded-xl border border-red-200 bg-white p-6 dark:border-red-900/60 dark:bg-slate-800">
          <p className="text-sm text-red-600 dark:text-red-400">
            {error || "Profile information is unavailable."}
          </p>

          <button
            onClick={fetchProfile}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white transition hover:bg-indigo-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </MainLayout>
    );
  }

  // Profile initials
  const initials = profile.name
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <MainLayout>
      <div className="space-y-6">

        {/* Page heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            View and manage your personal account information.
          </p>
        </div>

        {/* Profile overview */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {initials || "U"}
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
                {profile.email}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {profile.role?.name || "No role assigned"}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    profile.isActive
                      ? "bg-green-50 text-green-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                      : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                  }`}
                >
                  {profile.isActive
                    ? "Active Account"
                    : "Inactive Account"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Profile form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Personal Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              Update your basic account details.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-3 top-3 text-gray-400 dark:text-slate-500"
                  />

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={50}
                    className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-900/40"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-3 text-gray-400 dark:text-slate-500"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-900/40"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Account Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
              Account Information
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div className="flex items-center gap-3">
                <ShieldCheck
                  className="text-indigo-600 dark:text-indigo-400"
                  size={20}
                />

                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Assigned Role
                  </p>

                  <p className="text-sm font-medium text-gray-900 dark:text-slate-100">
                    {profile.role?.name || "Not assigned"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CalendarDays
                  className="text-indigo-600 dark:text-indigo-400"
                  size={20}
                />

                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Member Since
                  </p>

                  <p className="text-sm font-medium text-gray-900 dark:text-slate-100">
                    {profile.createdAt
                      ? new Date(profile.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Change Password */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
              Change Password
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              Leave this field empty if you don't want to change your password.
            </p>

            <div className="mt-5 max-w-md">
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
                New Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-3 text-gray-400 dark:text-slate-500"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-indigo-900/40"
                />
              </div>
            </div>
          </section>

          {/* Feedback */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              {success}
            </div>
          )}

          {/* Save button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
};

export default Profile;
