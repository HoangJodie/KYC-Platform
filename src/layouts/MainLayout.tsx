import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <main className="max-w-6xl mx-auto p-4">
      <Outlet />
    </main>
  );
}

