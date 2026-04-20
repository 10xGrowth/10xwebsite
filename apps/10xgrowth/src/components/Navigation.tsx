'use client';

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@platform/ui/components/button";
import { Menu, X, User, LogOut } from "lucide-react";
import { UserMenu, useAuth, useWallet } from "@platform/auth";
import { getVisibleNavLinks, useAppConfig } from "@platform/config";
import { useNotifications } from "@platform/community";
import { Zap } from "lucide-react";

import logoImg from "@/assets/logo.png";

const darkHeroPages = [
  "/David-Innovation-Strategy-Leadership",
  "/Happy-Ajay-Growth-Systems",
  "/Karan-Zoho-Whatsapp",
  "/services/growth-operating-system",
  "/services/zoho-business-operating-system",
  "/services/growth-studio",
  "/services/performance-marketing",
];

function WalletBalance() {
  const { wallet } = useWallet();
  return <span>{wallet?.balance ?? 0}</span>;
}
export function Navigation() {
  const appConfig = useAppConfig();
  const navLinks = getVisibleNavLinks(appConfig).map((link) => ({
    name: link.label,
    href: link.href,
    type: link.href.startsWith("/#") ? "hash" : "route",
  }));
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user } = useAuth();
  const { unreadCount } = useNotifications();
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  const pendingHashRef = useRef<string | null>(null);

  const isDarkHeroPage = darkHeroPages.includes(pathname ?? "");

  // Scroll to a hash after route change settles
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = pendingHashRef.current || window.location.hash;
      if (hash) {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          // Delay slightly to ensure layout has settled (especially for motion components)
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth" });
            pendingHashRef.current = null;
          }, 100);
        }
      }
    };

    handleHashScroll();
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  );
  const headerBackdrop = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
  const headerShadow = useTransform(
    scrollY,
    [0, 50],
    ["none", "0 4px 6px -1px rgba(0, 0, 0, 0.05)"]
  );

  const handleNavClick = (href: string, type: string) => {
    setIsMobileOpen(false);

    if (type === "route") {
      router.push(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const hash = href.replace("/", "");
      if (pathname !== "/") {
        pendingHashRef.current = hash;
        router.push("/");
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      style={{
        backgroundColor: headerBackground,
        backdropFilter: headerBackdrop,
        boxShadow: headerShadow,
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => router.push("/")}
          >
            {appConfig.logo && (
              <Image src={appConfig.logo} alt={appConfig.name} height={40} className="h-10 w-auto" />
            )}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = link.href === "/" 
                ? pathname === "/" 
                : pathname === link.href || pathname?.startsWith(link.href + "/");
              
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href, link.type)}
                  suppressHydrationWarning
                  className={`relative text-sm font-medium transition-colors group ${isActive
                      ? "text-[hsl(var(--blue-tech))]"
                      : isScrolled || !isDarkHeroPage
                        ? "text-foreground/80 hover:text-[hsl(var(--blue-tech))]"
                        : "text-white hover:text-[hsl(var(--blue-tech))]"
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[hsl(var(--blue-tech))] transition-all ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </button>
              );
            })}

            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard/billing">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-bold border border-primary/20"
                  >
                    <Zap size={14} className="fill-primary" />
                    <WalletBalance />
                  </motion.div>
                </Link>
                <UserMenu 
                  unreadCount={unreadCount} 
                  showNotifications={true} 
                />
              </div>
            ) : (
              <Button
                onClick={() => router.push("/login")}
                className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white rounded-full px-6 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Login
              </Button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              suppressHydrationWarning
              className={`${isScrolled || !isDarkHeroPage ? "text-foreground" : "text-white"} p-2 relative z-[60]`}
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            {user && (
              <div className="relative z-[60]">
                <UserMenu 
                  unreadCount={unreadCount} 
                  showNotifications={true} 
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-background border-b border-border absolute w-full"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 shadow-xl">
              {navLinks.map((link) => {
                const isActive = link.href === "/" 
                  ? pathname === "/" 
                  : pathname === link.href || pathname?.startsWith(link.href + "/");
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href, link.type)}
                    suppressHydrationWarning
                    className={`block w-full text-left px-3 py-4 text-base font-medium hover:bg-muted rounded-lg ${isActive ? "text-[hsl(var(--blue-tech))]" : "text-foreground"
                      }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-2">
                {!user && (
                  <Button
                    onClick={() => {
                      router.push("/login");
                      setIsMobileOpen(false);
                    }}
                    className="w-full bg-[hsl(var(--orange-action))] text-white rounded-full mt-4"
                  >
                    Login
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
