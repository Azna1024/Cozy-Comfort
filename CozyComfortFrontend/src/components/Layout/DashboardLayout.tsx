import { Link, useLocation } from "react-router-dom";
import { ReactNode, useState } from "react";
import {
  Package,
  ShoppingCart,
  ClipboardList,
  Factory,
  Truck,
  Store,
  LogOut,
  Menu,
  X,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
  title: string;
  role: string;
  children: ReactNode;
}

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

// Navigation items by role
const roleNavItems: Record<string, NavItem[]> = {
  "Seller Portal": [
    { to: "/inventory", label: "Blanket Catalog", icon: <Package className="h-5 w-5" /> },
    { to: "/my-orders", label: "My Orders", icon: <ShoppingCart className="h-5 w-5" /> },
  ],
    "Manufacturer Portal": [
        { to: "/manufacturer", label: "Production", icon: <Factory className="h-5 w-5" /> },
        { to: "/manufacturer/orders", label: "Orders", icon: <ClipboardList className="h-5 w-5" /> },
    ],

  "Distributor Portal": [
    { to: "/distributor-inventory", label: "Inventory", icon: <Truck className="h-5 w-5" /> },
    { to: "/distributor-orders", label: "Orders", icon: <ClipboardList className="h-5 w-5" /> },
  ],
};

// Icons for roles
const roleIcons: Record<string, ReactNode> = {
  "Seller Portal": <Store className="h-6 w-6" />,
  "Manufacturer Portal": <Factory className="h-6 w-6" />,
  "Distributor Portal": <Truck className="h-6 w-6" />,
};

const DashboardLayout = ({ title, role, children }: DashboardLayoutProps) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navItems = roleNavItems[role] || [];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-border">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
            {roleIcons[role] || <LayoutDashboard className="h-6 w-6" />}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-foreground truncate">{role}</h2>
            <p className="text-xs text-muted-foreground">Dashboard</p>
          </div>
          <button
            className="lg:hidden p-1 rounded text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive(item.to)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {isActive(item.to) && <ChevronRight className="h-4 w-4" />}
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-border">
          <Button variant="ghost" size="sm" asChild className="w-full justify-start">
            <Link to="/login">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-card/95 backdrop-blur px-4 lg:px-6 h-16">
          <button
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-accent"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground truncate">{title}</h1>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
