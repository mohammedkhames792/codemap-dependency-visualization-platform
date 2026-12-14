import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { BrandMark } from "@/components/layout/Brand";

function Splash() {
  return (
    <div className="flex h-dvh items-center justify-center bg-app">
      <div className="flex flex-col items-center gap-4">
        <BrandMark className="h-12 w-12 animate-pulse" />
        <p className="text-xs text-subtle">Restoring session…</p>
      </div>
    </div>
  );
}

/** Only authenticated users may enter; everyone else is sent to /login and returned afterwards. */
export function ProtectedRoute() {
  const status = useAuthStore((s) => s.status);
  const location = useLocation();
  if (status === "loading") return <Splash />;
  if (status === "unauthenticated") return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

/** Auth screens are hidden from signed-in users. */
export function GuestRoute() {
  const status = useAuthStore((s) => s.status);
  if (status === "loading") return <Splash />;
  if (status === "authenticated") return <Navigate to="/" replace />;
  return <Outlet />;
}
