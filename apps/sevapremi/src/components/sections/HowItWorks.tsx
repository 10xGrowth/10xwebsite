'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Users, Target } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Describe',
    description: 'Tell us about the cause you care about. Our AI helps structure your idea into a Circle with clear milestones.',
    color: 'text-seva-primary',
    bg: 'bg-seva-primary/10',
  },
  {
    icon: Users,
    title: 'Form Circle',
    description: 'Invite volunteers, set goals, and organize your community. Everyone can see progress and contribute.',
    color: 'text-seva-secondary',
    bg: 'bg-seva-secondary/10',
  },
  {
    icon: Target,
    title: 'Act & Track',
    description: 'Post updates, complete milestones, raise funds, and celebrate impact together.',
    color: 'text-seva-accent',
    bg: 'bg-amber-500/10',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-seva-dark mb-4">
            How It Works
          </h2>
          <p className="text-seva-dark/60 max-w-xl mx-auto">
            Three simple steps to go from idea to impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${step.bg} mb-5`}>
                <step.icon className={`h-7 w-7 ${step.color}`} />
              </div>
              <div className="text-xs font-bold text-seva-dark/30 uppercase tracking-wider mb-2">
                Step {idx + 1}
              </div>
              <h3 className="text-xl font-bold font-heading text-seva-dark mb-3">
                {step.title}
              </h3>
              <p className="text-seva-dark/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
