'use client';

import { motion } from 'framer-motion';
import { Leaf, BookOpen, HeartPulse, Droplets, Users, Tractor } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    icon: Leaf,
    label: 'Environment',
    description: 'Clean rivers, tree planting, zero-waste drives, pollution reduction.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    examples: ['River clean-up', 'Zero Waste Girivalam', 'Plastic-free drives'],
  },
  {
    icon: BookOpen,
    label: 'Education',
    description: 'Tutoring, digital literacy, scholarships and school support programs.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    examples: ['Village tutoring', 'Digital skills', 'Library drives'],
  },
  {
    icon: HeartPulse,
    label: 'Health',
    description: 'Wellness campaigns, mental health, addiction support, preventive care.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    examples: ['Smoke-Free Lives', 'Vegan Auroville', 'Mental health walks'],
  },
  {
    icon: Droplets,
    label: 'Sanitation',
    description: 'Clean water access, hygiene awareness, toilet construction initiatives.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    examples: ['Toilet access', 'Water purification', 'Hygiene kits'],
  },
  {
    icon: Users,
    label: "Women's Empowerment",
    description: 'Skill building, safety, self-help groups, leadership programs.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    examples: ['Skill workshops', 'Safety patrols', 'SHG support'],
  },
  {
    icon: Tractor,
    label: 'Rural Development',
    description: 'Road safety, infrastructure, farmer support and rural livelihood.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    examples: ['Accident-free roads', 'Farmer cooperatives', 'Solar lights'],
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-[#0D0D1A]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-seva-secondary font-semibold text-sm uppercase tracking-widest mb-4">Causes</p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight mb-6">
            Every cause has a Circle.
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            SevaPremi supports six categories of social impact — each with its own community of
            organizers, volunteers and donors ready to act.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/circles?category=${cat.label.toLowerCase().replace(/\s+/g, '_')}`}
                className={`group block bg-white/[0.03] hover:bg-white/[0.06] border ${cat.border} rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${cat.bg} mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className={`h-5 w-5 ${cat.color}`} />
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">{cat.label}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.examples.map((ex) => (
                    <span key={ex} className={`text-xs ${cat.bg} ${cat.color} px-2.5 py-1 rounded-full`}>
                      {ex}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
