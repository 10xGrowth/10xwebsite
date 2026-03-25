'use client';

import { motion } from 'framer-motion';
import { Eye, Lightbulb, Sparkles, Users, BarChart3, Trophy, ArrowDown } from 'lucide-react';

const steps = [
  {
    icon: Eye,
    number: '01',
    title: 'See a problem',
    description:
      'You notice something in your community that needs fixing. A polluted lake. Kids dropping out of school. Accidents on a dangerous road.',
    action: 'Post it to the Problems Directory so others can see it too.',
    color: 'text-rose-400',
    border: 'border-rose-500/20',
    bg: 'bg-rose-500/10',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Find or share a solution',
    description:
      'Maybe you already know what works. Or maybe someone in the Solutions Directory has already figured it out. Connect the dots.',
    action: 'Link a proven solution to the problem — or propose a new one.',
    color: 'text-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Create a Circle with AI',
    description:
      'Describe your initiative in your own words. Our AI co-creator structures it into a Circle with milestones, roles and a timeline.',
    action: 'Go from fuzzy idea to published Circle in under 2 minutes.',
    color: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Users,
    number: '04',
    title: 'People join your Circle',
    description:
      'Volunteers discover your Circle by cause and location. Donors find you through transparent fund tracking. Organizers co-lead with you.',
    action: 'The Changemakers Directory makes you visible to the right people.',
    color: 'text-seva-secondary',
    border: 'border-seva-secondary/20',
    bg: 'bg-seva-secondary/10',
  },
  {
    icon: BarChart3,
    number: '05',
    title: 'Track progress publicly',
    description:
      'Post updates, complete milestones, share photos. Every action is visible — building trust, attracting support and keeping momentum alive.',
    action: 'Transparency is what separates a Circle from a WhatsApp group.',
    color: 'text-seva-primary',
    border: 'border-seva-primary/20',
    bg: 'bg-seva-primary/10',
  },
  {
    icon: Trophy,
    number: '06',
    title: 'Impact is celebrated',
    description:
      'Completed milestones earn points. Consistent contributors rise on the leaderboard. Your Circle\'s impact is permanent — documented for all to see.',
    action: 'Every SevaPremi becomes a Changemaker with a proven track record.',
    color: 'text-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/10',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28 px-6 bg-[#080810]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-seva-secondary font-semibold text-sm uppercase tracking-widest mb-4">The Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            From seeing to doing.
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Six steps that connect a problem to lasting impact.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[31px] top-4 bottom-4 w-px bg-gradient-to-b from-rose-500/30 via-seva-primary/30 to-amber-500/30 hidden md:block" />

          <div className="space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className={`relative flex gap-6 md:gap-8 p-6 md:p-8 rounded-2xl bg-white/[0.02] border ${step.border} hover:bg-white/[0.04] transition-all group`}>
                  {/* Icon */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className={`w-14 h-14 rounded-2xl ${step.bg} border ${step.border} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                      <step.icon className={`h-6 w-6 ${step.color}`} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-bold ${step.color} uppercase tracking-widest mb-2`}>
                      Step {step.number}
                    </div>
                    <h3 className="text-xl font-bold font-heading text-white mb-3">{step.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed mb-3">{step.description}</p>
                    <p className={`text-sm font-medium ${step.color}`}>→ {step.action}</p>
                  </div>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="h-4 w-4 text-white/10" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
