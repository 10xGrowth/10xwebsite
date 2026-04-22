'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "../../index";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  name: string;
  href: string;
  icon: LucideIcon;
  /** Optional sub-items rendered as an accordion group */
  children?: Omit<MenuItem, 'children'>[];
}

interface SidebarProps {
  className?: string;
  menuItems: MenuItem[];
}

function NavItem({
  item,
  collapsed,
  onClose,
}: {
  item: MenuItem;
  collapsed: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const hasChildren = !!item.children?.length;

  const isParentActive =
    item.href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname === item.href || pathname?.startsWith(item.href + '/') ||
        (hasChildren && item.children!.some(c =>
          pathname === c.href || pathname?.startsWith(c.href + '/')
        ));

  const [open, setOpen] = useState(isParentActive && hasChildren);

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen(v => !v)}
          title={collapsed ? item.name : undefined}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
            isParentActive
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
            collapsed && "justify-center px-2"
          )}
        >
          <item.icon className={cn("w-5 h-5 shrink-0", isParentActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.name}</span>
              <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", open && "rotate-180")} />
            </>
          )}
        </button>
        <AnimatePresence initial={false}>
          {open && !collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="ml-4 pl-4 border-l border-border space-y-1 mt-1 mb-1">
                {item.children!.map(child => {
                  const isActive = pathname === child.href || pathname?.startsWith(child.href + '/');
                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 group",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <child.icon className="w-4 h-4 shrink-0" />
                      {child.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const isActive =
    item.href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname === item.href || pathname?.startsWith(item.href + '/');

  return (
    <Link
      href={item.href}
      onClick={onClose}
      title={collapsed ? item.name : undefined}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
        isActive
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
        collapsed && "justify-center px-2"
      )}
    >
      <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
      {!collapsed && <span>{item.name}</span>}
    </Link>
  );
}

export function Sidebar({ className, menuItems }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const NavContent = ({ mobile = false }: { mobile?: boolean }) => (
    <nav className="flex-1 px-3 space-y-1 mt-4 overflow-y-auto">
      {menuItems.map((item) => (
        <NavItem
          key={item.href}
          item={item}
          collapsed={!mobile && collapsed}
          onClose={mobile ? () => setMobileOpen(false) : undefined}
        />
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "bg-card/50 border-r border-border h-[calc(100vh-4rem)] sticky top-16 flex-shrink-0 flex-col pt-4 hidden md:flex backdrop-blur-md transition-all duration-300",
          collapsed ? "w-[72px]" : "w-64",
          className
        )}
      >
        {/* Collapse toggle */}
        <div className={cn("px-3 mb-2 flex", collapsed ? "justify-center" : "justify-end")}>
          <button
            onClick={() => setCollapsed(v => !v)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
        <NavContent />
      </aside>

      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden w-full sticky top-[80px] sm:top-[90px] z-30 bg-background/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-start gap-4 shadow-sm">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors flex items-center justify-center relative z-40"
        >
          <Menu size={20} />
        </button>
        <span className="font-semibold text-sm text-foreground">Menu</span>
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
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed top-0 left-0 z-[48] h-full w-64 bg-background border-r border-border pt-20 flex flex-col md:hidden shadow-2xl"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
              <NavContent mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
