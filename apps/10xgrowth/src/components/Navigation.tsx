'use client';

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@platform/ui/components/button";
import { Menu, X, User, LogOut } from "lucide-react";
import { UserMenu, useAuth, useWallet } from "@platform/auth";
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

const navLinks = [
  { name: "Home", href: "/", type: "route" },
  { name: "Services", href: "/#services", type: "hash" },
  { name: "Process", href: "/#process", type: "hash" },
  { name: "Why Us", href: "/#why-us", type: "hash" },
  { name: "Team", href: "/#team", type: "hash" },
  { name: "About Us", href: "/about", type: "route" },
];

function WalletBalance() {
  const { wallet } = useWallet();
  return <span>{wallet?.balance ?? 0}</span>;
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user } = useAuth();
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  const pendingHashRef = useRef<string | null>(null);

  const isDarkHeroPage = darkHeroPages.includes(pathname ?? "");

  // Scroll to a pending hash after route change settles
  useEffect(() => {
    if (pendingHashRef.current) {
      const id = pendingHashRef.current;
      pendingHashRef.current = null;
      const element = document.querySelector(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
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
            <Image src={logoImg} alt="10xGrowth" height={40} className="h-10 w-auto" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
<<<<<<< Updated upstream
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href, link.type)}
                suppressHydrationWarning
                className={`relative text-sm font-medium transition-colors group ${pathname === link.href
                    ? "text-[hsl(var(--blue-tech))]"
                    : isScrolled || !isDarkHeroPage
                      ? "text-foreground/80 hover:text-[hsl(var(--blue-tech))]"
                      : "text-white hover:text-[hsl(var(--blue-tech))]"
                  }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[hsl(var(--blue-tech))] transition-all ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
=======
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
>>>>>>> Stashed changes
                    }`}
                />
              </button>
            ))}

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
                <UserMenu />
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

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              suppressHydrationWarning
              className={`${isScrolled || !isDarkHeroPage ? "text-foreground" : "text-white"} p-2`}
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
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
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href, link.type)}
                  suppressHydrationWarning
                  className={`block w-full text-left px-3 py-4 text-base font-medium hover:bg-muted rounded-lg ${pathname === link.href ? "text-[hsl(var(--blue-tech))]" : "text-foreground"
                    }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4">
                {user ? (
                  <UserMenu />
                ) : (
                  <Button
                    onClick={() => {
                      router.push("/login");
                      setIsMobileOpen(false);
                    }}
                    className="w-full bg-[hsl(var(--orange-action))] text-white rounded-full"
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
