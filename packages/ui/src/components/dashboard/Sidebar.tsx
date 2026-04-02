'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "../../index";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  className?: string;
  menuItems: MenuItem[];
}

export function Sidebar({ className, menuItems }: SidebarProps) {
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
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn("w-64 bg-card/50 border-r border-border h-[calc(100vh-110px)] sticky top-[110px] flex-shrink-0 flex-col pt-6 hidden md:flex backdrop-blur-md", className)}>
        <NavContent />
      </aside>

      {/* Mobile Sidebar Toggle (Top Dashboard Navigation Bar) */}
      <div className="md:hidden w-full sticky top-[80px] sm:top-[90px] z-[55] bg-background/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-start gap-4 shadow-sm">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors flex items-center justify-center relative z-[60]"
        >
          <Menu size={20} />
        </button>
        <span className="font-semibold text-sm text-foreground">Dashboard Menu</span>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed top-0 left-0 z-[60] h-full w-64 bg-background border-r border-border pt-20 flex flex-col md:hidden shadow-2xl"
            >
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
