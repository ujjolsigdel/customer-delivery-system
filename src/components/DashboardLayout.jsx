import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const routeTitles = {
  "/": "Dashboard",
  "/orders": "Orders",
  "/deliveries": "Deliveries",
  "/customers": "Customers",
  "/tracking": "Tracking",
  "/analytics": "Analytics",
  "/notifications": "Notifications",
  "/settings": "Settings",
};

function getPageTitle(pathname) {
  if (routeTitles[pathname]) return routeTitles[pathname];
  if (pathname.startsWith("/orders/")) return "Order details";
  if (pathname.startsWith("/customers/")) return "Customer";
  return "DeliverX";
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return <div className="h-10 w-10 rounded-md bg-muted/50 animate-pulse" />;
  }
  const isDark = resolvedTheme === "dark";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-foreground" />
          ) : (
            <Moon className="h-4 w-4 text-foreground" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {isDark ? "Light mode" : "Dark mode"}
      </TooltipContent>
    </Tooltip>
  );
}

export function DashboardLayout({ children }) {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 px-4 sticky top-0 z-10 transition-colors">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="rounded-md hover:bg-muted/50 transition-colors" />
              <h2 className="font-heading text-sm font-semibold text-foreground truncate">
                {pageTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Button variant="ghost" size="icon" className="relative rounded-full" asChild>
                <Link to="/notifications" aria-label="Notifications">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
                </Link>
              </Button>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto transition-opacity duration-200">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}