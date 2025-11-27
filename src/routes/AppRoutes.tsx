import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../features/auth/LoginPage";
import ProfilePage from "../features/profile/ProfilePage";
import ClientsPage from "../features/clients/ClientsPage";
import KycPage from "../features/kyc/KycPage";
import PreviewPage from "../features/review/PreviewPage";
import ResultsPage from "../features/results/ResultsPage";
import { useAppSelector } from "../store";
import RootLayout from "../layouts/RootLayout";
import MainLayout from "../layouts/MainLayout";

export default function AppRoutes() {
  const { user } = useAppSelector((s) => s.auth);

  const renderHomeRedirect = () => {
    if (!user) return <Navigate to="/login" replace />;
    return user.role === "OFFICER"
      ? <Navigate to="/clients" replace />
      : <Navigate to={`/profile/${user.id}`} replace />;
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<RootLayout />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={renderHomeRedirect()} />

          <Route
            path="/clients"
            element={
              <ProtectedRoute roles={["OFFICER"]}>
                <ClientsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile/:userId"
            element={
              <ProtectedRoute roles={["USER", "OFFICER"]}>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/kyc/:userId"
            element={
              <ProtectedRoute roles={["USER", "OFFICER"]}>
                <KycPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reviews"
            element={
              <ProtectedRoute roles={["OFFICER"]}>
                <PreviewPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/results"
            element={
              <ProtectedRoute roles={["USER", "OFFICER"]}>
                <ResultsPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>
    </Routes>
  );
}
