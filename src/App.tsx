import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { GuestRoute, ProtectedRoute } from "@/app/routes";
import { AppShell } from "@/components/layout/AppShell";
import AnalysisPage from "@/features/analysis/AnalysisPage";
import ArchitecturePage from "@/features/architecture/ArchitecturePage";
import ForgotPasswordPage from "@/features/auth/ForgotPasswordPage";
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";
import DashboardPage from "@/features/dashboard/DashboardPage";
import GraphPage from "@/features/graph/GraphPage";
import InsightsPage from "@/features/insights/InsightsPage";
import ProjectDetailPage from "@/features/projects/ProjectDetailPage";
import ProjectsPage from "@/features/projects/ProjectsPage";
import { useAuthStore } from "@/stores/authStore";
import { applyTheme, useUIStore } from "@/stores/uiStore";

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const theme = useUIStore((s) => s.theme);

  // Session restore happens after mount so server/client markup can never diverge.
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <HashRouter>
      <Toaster theme={theme} position="bottom-right" richColors closeButton toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
