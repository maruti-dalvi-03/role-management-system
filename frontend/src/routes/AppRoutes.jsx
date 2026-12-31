
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";

import { useAuth } from "../features/auth/authHooks";
import Users from "../pages/users/Users";
import Roles from "../pages/roles/Roles";

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-slate-500">
          Restoring your session...
        </p>
      </div>
    );
  }

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Login />
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute module="dashboard">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />

{/* users management */}
        <Route
        path="/users"
        element={
            <ProtectedRoute module="users">
            <Users />
            </ProtectedRoute>
        }
        />

{/* Role management  */}
        <Route
  path="/roles"
  element={
    <ProtectedRoute module="roles">
      <Roles />
    </ProtectedRoute>
  }
/>



    </Routes>

    
  );
}

export default AppRoutes;
