
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { loginSchema } from "../../features/auth/authValidation";
import { loginUser } from "../../features/auth/authService";
import { useAppDispatch } from "../../features/auth/authHooks";
import { setCredentials } from "../../features/auth/authSlice";

function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      setApiError("");

      const data = await loginUser(values);

      dispatch(
        setCredentials({
          user: data.user,
          token: data.token,
        })
      );

      navigate("/dashboard", { replace: true });
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Unable to log in. Please try again."
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

        <div className="hidden flex-col justify-between bg-slate-950 p-12 text-white md:flex">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-500 p-3">
              <ShieldCheck size={26} />
            </div>
            <span className="text-xl font-bold">
              AccessControl
            </span>
          </div>

          <div>
            <h1 className="text-4xl font-bold leading-tight">
              Manage access.
              <br />
              Protect your workspace.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              A centralized platform for managing users,
              roles and permissions securely.
            </p>
          </div>

          <p className="text-xs text-slate-400">
            Secure Role Management System
          </p>
        </div>

        <div className="p-8 sm:p-12">
          <div className="mb-8">
            <div className="mb-5 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600 md:hidden">
              <ShieldCheck size={28} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to access your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>

              <input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...register("email")}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  {...register("password")}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {apiError && (
              <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {apiError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            Role Management System · Secure Access
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
