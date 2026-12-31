import { useEffect } from "react";
import { useAppDispatch } from "./authHooks";
import { getCurrentUser } from "./authService";
import { setUser, logout, setAuthLoading } from "./authSlice";

function SessionInitializer({ children }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      dispatch(setAuthLoading(false));
      return;
    }

    const restoreSession = async () => {
      try {
        const user = await getCurrentUser();
        dispatch(setUser(user));
      } catch (error) {
        const status = error.response?.status;

        if (status === 401 || status === 403) {
          dispatch(logout());
        } else {
          // Keep the token for a possible temporary network failure.
          dispatch(setAuthLoading(false));
        }
      }
    };

    restoreSession();
  }, [dispatch]);

  return children;
}

export default SessionInitializer;
