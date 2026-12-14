import { Menu } from "lucide-react";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { BrandMark } from "./Brand";
import { Breadcrumbs } from "./Breadcrumbs";
import { GlobalSearch, GlobalSearchTrigger } from "./GlobalSearch";
import { ProjectSelector } from "./ProjectSelector";
import { DesktopSidebar, MobileSidebar } from "./Sidebar";
import { NotificationsMenu, ProfileMenu, ThemeToggle } from "./TopBarMenus";

export function AppShell() {
  const setMobileNav = useUIStore((s) => s.setMobileNav);
  const { pathname } = useLocation();

  useEffect(() => {
    // Seed the analysis history once, using whatever projects are currently stored.
    useAnalysisStore.getState().seedIfNeeded(useProjectStore.getState().projects);
  }, []);

  useEffect(() => {
    setMobileNav(false);
  }, [pathname, setMobileNav]);

  return (
    <div className="flex h-dvh overflow-hidden bg-app text-fg">
      <DesktopSidebar />
      <MobileSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-sidebar/80 px-3 backdrop-blur sm:gap-3 sm:px-4">
          <button onClick={() => setMobileNav(true)} aria-label="Open menu" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted lg:hidden">
            <Menu className="h-4 w-4" />
          </button>
          <BrandMark className="h-7 w-7 shrink-0 sm:hidden" />
          <div className="hidden sm:block">
            <ProjectSelector />
          </div>
          <GlobalSearchTrigger />
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <NotificationsMenu />
            <ThemeToggle />
            <ProfileMenu />
          </div>
        </header>
        <div className="flex h-11 shrink-0 items-center border-b border-line bg-app px-3 sm:hidden">
          <ProjectSelector />
        </div>
        <Breadcrumbs />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <GlobalSearch />
    </div>
  );
}
