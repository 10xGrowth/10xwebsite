'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Lightbulb, CircleDot, UserCheck, ArrowRight } from 'lucide-react';

const pillars = [
  {
    step: '01',
    icon: AlertTriangle,
    title: 'Problems',
    subtitle: 'See it. Document it.',
    description:
      'A river full of plastic. A school with no roof. An intersection with weekly accidents. Problems are everywhere — but they stay invisible until someone documents them.',
    what: 'A community-built directory of real problems that need attention, organized by cause and location.',
    color: 'text-rose-400',
    border: 'border-rose-500/20',
    bg: 'bg-rose-500/10',
    glow: 'bg-rose-500/5',
    gradient: 'from-rose-500/20 to-transparent',
  },
  {
    step: '02',
    icon: Lightbulb,
    title: 'Solutions',
    subtitle: 'Know it. Share it.',
    description:
      'Someone in Pune has already solved what someone in Madurai is struggling with. Solutions exist — they just aren\'t connected to the people who need them.',
    what: 'A living directory of proven approaches, methods and ideas — linked to the problems they address.',
    color: 'text-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/10',
    glow: 'bg-emerald-500/5',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    step: '03',
    icon: CircleDot,
    title: 'Circles',
    subtitle: 'Act on it. Together.',
    description:
      'A Circle is a focused group organized around one cause. It has clear milestones, defined roles, public updates, and optional fundraising. This is where talk becomes action.',
    what: 'The action engine of SevaPremi — where problems meet solutions through organized collective effort.',
    color: 'text-seva-primary',
    border: 'border-seva-primary/20',
    bg: 'bg-seva-primary/10',
    glow: 'bg-seva-primary/5',
    gradient: 'from-seva-primary/20 to-transparent',
  },
  {
    step: '04',
    icon: UserCheck,
    title: 'Changemakers',
    subtitle: 'Be one. Find one.',
    description:
      'Every organizer, volunteer, donor and NGO on SevaPremi builds a public profile of their contributions. You can find the right people — or become the person others find.',
    what: 'A directory of real humans taking real action — searchable by role, cause, and location.',
    color: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/10',
    glow: 'bg-violet-500/5',
    gradient: 'from-violet-500/20 to-transparent',
  },
];

export default function Ecosystem() {
  return (
    <section className="py-28 px-6 bg-[#080810]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-seva-accent font-semibold text-sm uppercase tracking-widest mb-4">The SevaPremi Ecosystem</p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight mb-6">
            Four pillars.
            <br />
            <span className="text-white/30">One movement.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            SevaPremi isn&apos;t just one thing. It&apos;s an ecosystem where problems, solutions,
            action and people are connected in a cycle of continuous impact.
          </p>
        </motion.div>

        {/* Flywheel visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs text-white/25 font-medium">
            {['Problems', 'Solutions', 'Circles', 'Changemakers'].map((label, i) => (
              <span key={label} className="flex items-center gap-2">
                <span className={`${pillars[i].bg} ${pillars[i].color} px-3 py-1.5 rounded-full font-semibold`}>
                  {label}
                </span>
                {i < 3 && <ArrowRight className="h-3 w-3 text-white/20" />}
              </span>
            ))}
            <ArrowRight className="h-3 w-3 text-white/20 rotate-[135deg]" />
          </div>
        </motion.div>

        {/* Pillar cards */}
        <div className="space-y-5">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-gradient-to-r ${pillar.gradient} border ${pillar.border} rounded-3xl p-8 md:p-10 overflow-hidden group hover:border-opacity-50 transition-all duration-500`}
            >
              {/* Background glow on hover */}
              <div className={`absolute inset-0 ${pillar.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">
                {/* Icon + step */}
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl ${pillar.bg} border ${pillar.border} flex items-center justify-center mb-2`}>
                    <pillar.icon className={`h-7 w-7 ${pillar.color}`} />
                  </div>
                  <span className={`text-xs font-bold ${pillar.color} uppercase tracking-widest`}>
                    Pillar {pillar.step}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-1">
                    {pillar.title}
                  </h3>
                  <p className={`text-sm font-semibold ${pillar.color} mb-4`}>{pillar.subtitle}</p>
                  <p className="text-white/50 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                  <div className={`${pillar.bg} rounded-xl p-4 border ${pillar.border}`}>
                    <p className="text-white/70 text-sm leading-relaxed">
                      <span className={`font-semibold ${pillar.color}`}>What it is: </span>
                      {pillar.what}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
