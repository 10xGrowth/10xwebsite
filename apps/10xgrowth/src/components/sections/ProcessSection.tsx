'use client';

import { motion } from "framer-motion";
import { processSteps } from "@/data/home-data";

export function ProcessSection() {
  return (
    <motion.section
      id="process"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-32 bg-background overflow-hidden relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our <span className="text-[hsl(var(--blue-tech))]">Process</span>
          </h2>
          <p className="text-xl text-muted-foreground uppercase tracking-widest text-sm font-semibold">
            From Vision to Reality
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
                className="relative bg-white p-8 rounded-2xl border border-border shadow-lg text-center group transition-all duration-300 hover:shadow-2xl hover:border-[hsl(var(--blue-tech))/30]"
              >
                <div className="w-16 h-16 bg-[hsl(var(--background))] border-4 border-[hsl(var(--blue-tech))] text-[hsl(var(--blue-tech))] rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 relative z-10 group-hover:bg-[hsl(var(--blue-tech))] group-hover:text-white transition-colors duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-4 font-display group-hover:text-[hsl(var(--blue-tech))] transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
