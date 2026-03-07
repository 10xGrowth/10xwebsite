'use client';

import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/home-data";

export function ServicesSection() {
  return (
    <motion.section
      id="services"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-32 relative bg-slate-50/50 backdrop-blur-sm z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Our Growth <span className="text-[hsl(var(--green-growth))]">Ecosystem</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive suite of interconnected services designed to amplify your market
            presence and revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
