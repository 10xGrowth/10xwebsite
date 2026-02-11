import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

import logoPng from "@/assets/logo.png";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const [location, setLocation] = useLocation();

  const headerBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  );

  const headerBackdrop = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  const headerShadow = useTransform(
    scrollY,
    [0, 50],
    ["none", "0 4px 6px -1px rgba(0, 0, 0, 0.05)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", type: "route" },
    { name: "Services", href: "/#services", type: "hash" },
    { name: "Process", href: "/#process", type: "hash" },
    { name: "Why Us", href: "/#why-us", type: "hash" },
    { name: "Team", href: "/#team", type: "hash" },
    { name: "About Us", href: "/about", type: "route" },
  ];

  const handleNavClick = (href: string, type: string) => {
    setIsMobileOpen(false);

    if (type === "route") {
      setLocation(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // It's a hash link
      if (location !== "/") {
        setLocation("/");
        // Wait for navigation then scroll
        setTimeout(() => {
          const id = href.replace("/", "");
          const element = document.querySelector(id);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else {
        const id = href.replace("/", "");
        const element = document.querySelector(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <motion.header
      style={{
        backgroundColor: headerBackground,
        backdropFilter: headerBackdrop,
        boxShadow: headerShadow
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setLocation("/")}>
            <img src={logoPng} alt="10xGrowth" className="h-10 w-auto" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href, link.type)}
                className={`relative text-sm font-medium transition-colors group ${location === link.href ? "text-[hsl(var(--blue-tech))]" : "text-foreground/80 hover:text-[hsl(var(--blue-tech))]"}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-[hsl(var(--blue-tech))] transition-all ${location === link.href ? "w-full" : "w-0 group-hover:w-full"}`} />
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("/#contact", "hash")}
              className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white rounded-full px-6 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-foreground p-2"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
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
                className={`block w-full text-left px-3 py-4 text-base font-medium hover:bg-muted rounded-lg ${location === link.href ? "text-[hsl(var(--blue-tech))]" : "text-foreground"}`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4">
              <Button
                onClick={() => handleNavClick("/#contact", "hash")}
                className="w-full bg-[hsl(var(--orange-action))] text-white rounded-full"
              >
                Get Started
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
