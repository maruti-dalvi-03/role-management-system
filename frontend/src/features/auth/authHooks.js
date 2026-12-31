
import { useDispatch, useSelector } from "react-redux";

export const useAppDispatch = () => useDispatch();

export const useAuth = () =>
  useSelector((state) => state.auth);
