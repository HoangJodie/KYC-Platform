import { Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import { logout } from "../features/auth/slice";
import AppSidebar from "../components/AppSidebar";

export default function RootLayout() {
  const { user } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();

  return (
    <div className="min-h-screen bg-gray-50">
      <AppSidebar user={user} onLogout={() => dispatch(logout())} />
      <div className="ml-56">
        <Outlet />
      </div>
    </div>
  );
}
