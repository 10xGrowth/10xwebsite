'use client';

import { motion } from 'framer-motion';
import { Leaf, BookOpen, HeartPulse, Droplets, Users, Tractor } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    icon: Leaf,
    label: 'Environment',
    description: 'Clean rivers, tree planting, zero-waste drives, pollution reduction.',
    color: 'text-[#007D4F]',
    bg: 'bg-[#007D4F]/10',
    border: 'border-[#007D4F]/25',
    examples: ['River clean-up', 'Zero Waste Girivalam', 'Plastic-free drives'],
  },
  {
    icon: BookOpen,
    label: 'Education',
    description: 'Tutoring, digital literacy, scholarships and school support programs.',
    color: 'text-[#8B8B00]',
    bg: 'bg-[#ECEC2B]/20',
    border: 'border-[#ECEC2B]/40',
    examples: ['Village tutoring', 'Digital skills', 'Library drives'],
  },
  {
    icon: HeartPulse,
    label: 'Health',
    description: 'Wellness campaigns, mental health, addiction support, preventive care.',
    color: 'text-[#A0404A]',
    bg: 'bg-[#D87E8C]/12',
    border: 'border-[#D87E8C]/30',
    examples: ['Smoke-Free Lives', 'Vegan Auroville', 'Mental health walks'],
  },
  {
    icon: Droplets,
    label: 'Sanitation',
    description: 'Clean water access, hygiene awareness, toilet construction initiatives.',
    color: 'text-[#38768B]',
    bg: 'bg-[#38768B]/10',
    border: 'border-[#38768B]/25',
    examples: ['Toilet access', 'Water purification', 'Hygiene kits'],
  },
  {
    icon: Users,
    label: "Women's Empowerment",
    description: 'Skill building, safety, self-help groups, leadership programs.',
    color: 'text-[#7A4E7A]',
    bg: 'bg-[#B97E9C]/12',
    border: 'border-[#B97E9C]/25',
    examples: ['Skill workshops', 'Safety patrols', 'SHG support'],
  },
  {
    icon: Tractor,
    label: 'Rural Development',
    description: 'Road safety, infrastructure, farmer support and rural livelihood.',
    color: 'text-[#0056D6]',
    bg: 'bg-[#0056D6]/10',
    border: 'border-[#0056D6]/25',
    examples: ['Accident-free roads', 'Farmer cooperatives', 'Solar lights'],
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-seva-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[#38768B] font-semibold text-sm uppercase tracking-widest mb-4">Causes</p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight mb-6">
            Every cause has a Circle.
          </h2>
          <p className="text-seva-charcoal-soft text-lg max-w-2xl mx-auto leading-relaxed">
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
                className={`group block bg-white border ${cat.border} rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${cat.bg} mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className={`h-5 w-5 ${cat.color}`} />
                </div>
                <h3 className="text-lg font-bold font-heading text-seva-charcoal mb-2">{cat.label}</h3>
                <p className="text-seva-charcoal-soft text-sm leading-relaxed mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.examples.map((ex) => (
                    <span key={ex} className={`text-xs ${cat.bg} ${cat.color} px-2.5 py-1 rounded-full font-medium`}>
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
