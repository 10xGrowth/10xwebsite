'use client';

import { motion } from 'framer-motion';
import { BarChart3, Sparkles, Users } from 'lucide-react';

const benefits = [
  {
    icon: BarChart3,
    title: 'Real Impact',
    description:
      'Every milestone is tracked publicly. Every rupee raised is documented. No vague promises — only verified progress your community can see.',
    iconColor: 'text-[#007D4F]',
    iconBg: 'bg-[#007D4F]/10',
    accent: '#007D4F',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Start',
    description:
      'Describe your idea in plain words. Our AI co-creator structures it into a full Circle — with milestones, roles, and a plan — in under 2 minutes.',
    iconColor: 'text-[#0056D6]',
    iconBg: 'bg-[#0056D6]/10',
    accent: '#0056D6',
  },
  {
    icon: Users,
    title: 'Find Your Role',
    description:
      'Whether you want to lead, volunteer, donate, or scale as an NGO — SevaPremi has a place for every kind of changemaker.',
    iconColor: 'text-[#7A4E7A]',
    iconBg: 'bg-[#B97E9C]/15',
    accent: '#B97E9C',
  },
];

export default function WhyJoin() {
  return (
    <section className="py-24 px-6 bg-seva-cream">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#0056D6] font-semibold text-sm uppercase tracking-widest mb-4">
            Why SevaPremi
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight">
            Built for real action.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${b.iconBg} mb-5 self-start`}>
                <b.icon className={`h-6 w-6 ${b.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold font-serif text-seva-charcoal mb-3">
                {b.title}
              </h3>
              <p className="text-seva-charcoal-soft text-sm leading-relaxed">
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
