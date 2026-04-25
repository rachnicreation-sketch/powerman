import { useEffect } from "react";
import { Link, useNavigate, useLocation, Outlet } from "react-router-dom";
import { LayoutDashboard, Briefcase, Settings, Users, Bell, LogOut, ChevronRight, Menu, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuth = localStorage.getItem("powerman_admin_auth") === "true";

  useEffect(() => {
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [isAuth, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("powerman_admin_auth");
    navigate("/admin/login");
  };

  const menuItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { title: "Paramètres Site", icon: Globe, path: "/admin/settings" },
    { title: "Offres d'emploi", icon: Briefcase, path: "/admin/jobs" },
    { title: "Annonces", icon: Bell, path: "/admin/announcements" },
    { title: "Partenaires", icon: Users, path: "/admin/partners" },
    { title: "Services", icon: Settings, path: "/admin/services" },
  ];

  if (!isAuth) return null;

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 bg-ink text-ink-foreground flex flex-col fixed inset-y-0 left-0 z-50">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
            <span className="text-primary italic">POWER</span>ADMIN
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-sm text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-ink/50 text-ink-foreground/70 hover:text-ink-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.title}
                {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <Separator className="mb-4 bg-ink-foreground/10" />
          <Button 
            variant="ghost" 
            className="w-full justify-start text-ink-foreground/70 hover:text-ink-foreground hover:bg-destructive/20"
            onClick={handleLogout}
          >
            <LogOut className="mr-3 h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-8 sticky top-0 z-40">
          <h1 className="font-semibold text-lg">
            {menuItems.find(item => item.path === location.pathname)?.title || "Administration"}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Session Administrateur</span>
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">AD</span>
            </div>
          </div>
        </header>
        
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
