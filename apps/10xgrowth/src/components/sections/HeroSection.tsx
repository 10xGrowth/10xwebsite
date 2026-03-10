'use client';

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@platform/ui/components/button";
import { taglines } from "@/data/home-data";

export function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const [isDesktop, setIsDesktop] = useState(true);
  const [currentTagline, setCurrentTagline] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden z-10"
    >
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-2/3 h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[hsl(var(--green-growth))] rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[hsl(var(--blue-tech))] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[hsl(var(--orange-action))] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="h-8 mb-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentTagline}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="text-[hsl(var(--orange-action))] font-semibold uppercase tracking-widest text-sm"
              >
                {taglines[currentTagline]}
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 text-foreground">
            Where Vision <br />
            <span className="text-gradient">Meets Execution</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
          >
            <span className="italic font-medium text-foreground">
              What if scaling felt less like a leap and more like a system?
            </span>
            <br />
            We connect vision to real outcomes — integrating strategy, technology, and growth into
            one system built to scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="h-14 px-8 rounded-full text-lg bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))/90] shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
            >
              Start Growing
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById("why-us")?.scrollIntoView({ behavior: "smooth" })}
              className="h-14 px-8 rounded-full text-lg border-2 hover:bg-muted transition-all hover:border-[hsl(var(--blue-tech))] active:scale-95"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        {/* Orbit Visual */}
        <motion.div
          style={{ y: isDesktop ? y1 : 0 }}
          className="flex justify-center items-center relative mt-16 md:mt-20 lg:mt-0 pb-16 lg:pb-0"
        >
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-dashed border-gray-300 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-6 sm:inset-8 lg:inset-10 border border-dashed border-[hsl(var(--green-growth))/30] rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-36 h-36 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-gradient-to-br from-white to-gray-50 rounded-full shadow-2xl flex items-center justify-center border border-white/50 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-[hsl(var(--blue-tech))/10] to-[hsl(var(--green-growth))/10] rounded-full animate-pulse" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/favicon.png" alt="10xGrowth" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain" />
              </div>

              <div className="absolute w-full h-full">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute w-full h-full"
                >
                  {[
                    { label: "Entrepreneurs &\nFounders", border: "border-blue-500", text: "text-blue-600", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-4 sm:-translate-y-5 lg:-translate-y-6" },
                    { label: "Professionals &\nCXOs", border: "border-red-500", text: "text-red-600", pos: "top-1/2 right-0 translate-x-4 sm:translate-x-5 lg:translate-x-6 -translate-y-1/2" },
                    { label: "Investors", border: "border-green-500", text: "text-green-600", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-4 sm:translate-y-5 lg:translate-y-6" },
                    { label: "Experts &\nTalent", border: "border-orange-500", text: "text-orange-600", pos: "top-1/2 left-0 -translate-x-4 sm:-translate-x-5 lg:-translate-x-6 -translate-y-1/2" },
                  ].map(({ label, border, text, pos }) => (
                    <div key={label} className={`absolute ${pos}`}>
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className={`bg-white/90 backdrop-blur-sm w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 ${border} flex flex-col items-center justify-center p-2 lg:p-3 text-center`}
                      >
                        <p className={`text-[9px] sm:text-[10px] lg:text-[11px] font-bold ${text} leading-tight`}>
                          {label.split("\n").map((line, i) => (
                            <span key={i}>{line}{i === 0 && label.includes("\n") ? <br /> : null}</span>
                          ))}
                        </p>
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
