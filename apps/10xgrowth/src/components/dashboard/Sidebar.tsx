'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserCircle, CreditCard, Settings, Menu, X } from "lucide-react";
import { cn } from "@platform/ui";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/myprofile", icon: UserCircle },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <nav className="flex-1 px-4 space-y-2 mt-4">
      {menuItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href + '/'));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
              isActive 
                ? "bg-[hsl(var(--blue-tech))]/10 text-[hsl(var(--blue-tech))]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-[hsl(var(--blue-tech))]"
            )}
          >
            <item.icon className={cn("w-5 h-5", isActive ? "text-[hsl(var(--blue-tech))]" : "text-slate-400 group-hover:text-[hsl(var(--blue-tech))]")} />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className={cn("w-64 bg-white border-r border-slate-200 h-[calc(100vh-110px)] sticky top-[110px] flex-shrink-0 flex-col pt-6 hidden md:flex", className)}>
        <NavContent />
      </aside>

      <div className="md:hidden fixed bottom-4 right-4 z-[60]">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-4 bg-[hsl(var(--blue-tech))] text-white rounded-full shadow-lg"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-slate-900/40 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed top-0 left-0 z-[60] h-full w-64 bg-white border-r border-slate-200 pt-20 flex flex-col md:hidden"
            >
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
