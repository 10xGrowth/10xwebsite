import { motion } from "framer-motion";
import { useState } from "react";
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

import logoPng from "@/assets/logo.png";

export function Footer() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <footer 
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
    >
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        animate={{
          width: isHovered ? "90%" : "280px",
          height: isHovered ? "auto" : "60px",
          y: isHovered ? -20 : -20,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="pointer-events-auto bg-foreground/95 backdrop-blur-md text-white rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        {!isHovered ? (
          <div className="h-full flex items-center justify-center space-x-2 cursor-pointer">
            <span className="font-display font-semibold">Connect with us</span>
            <ArrowUpRight size={16} />
          </div>
        ) : (
          <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <img src={logoPng} alt="10xGrowth" className="h-8 w-auto brightness-0 invert" />
              <p className="text-white/60 text-sm">
                Your partner in sustainable, scalable B2B growth.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-[hsl(var(--yellow-highlight))]">Explore</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[hsl(var(--yellow-highlight))]">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[hsl(var(--yellow-highlight))]">Social</h4>
              <div className="flex space-x-4">
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            
            <div className="md:col-span-4 border-t border-white/10 pt-4 text-center text-xs text-white/40">
              © {new Date().getFullYear()} 10xGrowth Inc. All rights reserved.
            </div>
          </div>
        )}
      </motion.div>
    </footer>
  );
}
