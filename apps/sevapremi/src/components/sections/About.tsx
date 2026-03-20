'use client';

import { motion } from 'framer-motion';
import { Leaf, BookOpen, HeartPulse, Droplets, Users, Tractor } from 'lucide-react';

const categories = [
  { icon: Leaf, label: 'Environment', color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
  { icon: BookOpen, label: 'Education', color: 'text-blue-600', bg: 'bg-blue-500/10' },
  { icon: HeartPulse, label: 'Health', color: 'text-rose-600', bg: 'bg-rose-500/10' },
  { icon: Droplets, label: 'Sanitation', color: 'text-cyan-600', bg: 'bg-cyan-500/10' },
  { icon: Users, label: "Women's Empowerment", color: 'text-purple-600', bg: 'bg-purple-500/10' },
  { icon: Tractor, label: 'Rural Development', color: 'text-amber-600', bg: 'bg-amber-500/10' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-seva-dark text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            What is SevaPremi?
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            SevaPremi is a platform for people who want to make a difference. We believe lasting
            change happens when communities organize around shared goals. Our Circles bring
            structure, accountability, and visibility to grassroots action.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${cat.bg} mb-3`}>
                <cat.icon className={`h-5 w-5 ${cat.color}`} />
              </div>
              <p className="text-sm font-medium text-white/80">{cat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
