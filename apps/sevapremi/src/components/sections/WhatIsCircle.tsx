'use client';

import { motion } from 'framer-motion';
import { Users, Target, TrendingUp, Heart, Sparkles, Shield } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Defined Roles',
    description: 'Every Circle has organizers, volunteers and donors — each with clear responsibilities.',
    color: 'from-seva-primary to-seva-accent',
  },
  {
    icon: Target,
    title: 'Milestones',
    description: 'Break the goal into achievable steps. Track completion publicly so everyone can see progress.',
    color: 'from-seva-secondary to-teal-400',
  },
  {
    icon: TrendingUp,
    title: 'Public Updates',
    description: 'Post progress reports, photos and wins. Visibility builds trust and attracts more support.',
    color: 'from-amber-500 to-orange-400',
  },
  {
    icon: Heart,
    title: 'Fundraising',
    description: 'Each Circle can raise funds with full transparency — every rupee tracked, every use documented.',
    color: 'from-rose-500 to-pink-400',
  },
  {
    icon: Sparkles,
    title: 'AI Co-Creator',
    description: 'Describe your idea in simple words. AI drafts your Circle plan with milestones and structure.',
    color: 'from-violet-500 to-purple-400',
  },
  {
    icon: Shield,
    title: 'Accountability',
    description: 'Public milestones, transparent funds, community updates — your Circle holds itself accountable.',
    color: 'from-cyan-500 to-blue-400',
  },
];

export default function WhatIsCircle() {
  return (
    <section className="py-28 px-6 bg-white relative">
      {/* Decorative center ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-slate-100 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[#0056D6] font-semibold text-sm uppercase tracking-widest mb-4">The Core Concept</p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight mb-6">
            Anatomy of a
            <span className="text-[#0056D6]"> Circle</span>
          </h2>
          <p className="text-seva-charcoal-soft text-lg max-w-2xl mx-auto leading-relaxed">
            A SevaPremi Circle is not a chat group. It&apos;s a structured, goal-driven
            unit of collective action — designed to turn good intentions into completed missions.
          </p>
        </motion.div>

        {/* Example Circle mockup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-20"
        >
          <div className="bg-seva-cream border border-slate-200 rounded-3xl p-8 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#007D4F]/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
            <div className="relative">
              {/* Mock circle header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#007D4F]/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">🌿</span>
                </div>
                <div>
                  <span className="text-xs bg-[#007D4F]/15 text-[#007D4F] px-2 py-0.5 rounded-full font-semibold">Environment</span>
                  <h3 className="text-xl font-bold text-seva-charcoal mt-1">Zero Waste Girivalam</h3>
                  <p className="text-seva-charcoal-soft text-sm">Tiruvannamalai, Tamil Nadu</p>
                </div>
              </div>

              {/* Mock stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-white rounded-xl p-3 text-center border border-slate-100">
                  <div className="text-lg font-bold text-seva-charcoal">47</div>
                  <div className="text-xs text-seva-charcoal/40">Members</div>
                </div>
                <div className="bg-white rounded-xl p-3 text-center border border-slate-100">
                  <div className="text-lg font-bold text-seva-charcoal">3/4</div>
                  <div className="text-xs text-seva-charcoal/40">Milestones</div>
                </div>
                <div className="bg-white rounded-xl p-3 text-center border border-slate-100">
                  <div className="text-lg font-bold text-[#38768B]">₹35K</div>
                  <div className="text-xs text-seva-charcoal/40">Raised</div>
                </div>
              </div>

              {/* Mock milestone tracker */}
              <div className="space-y-2">
                {['Survey Girivalam route', 'Recruit 50 volunteers', 'First zero-waste event'].map((m, i) => (
                  <div key={m} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                      i < 2 ? 'bg-[#007D4F] text-white' : i === 2 ? 'bg-[#0056D6]/20 border border-[#0056D6]/40' : 'bg-slate-100'
                    }`}>
                      {i < 2 ? '✓' : ''}
                    </div>
                    <span className={`text-sm ${i < 2 ? 'text-seva-charcoal/50 line-through' : 'text-seva-charcoal'}`}>{m}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 opacity-50">
                  <div className="w-5 h-5 rounded-full bg-slate-200" />
                  <span className="text-sm text-seva-charcoal-soft">Monthly zero-waste drives</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group bg-seva-cream hover:bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 transition-all duration-300 hover:shadow-sm"
            >
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-base font-bold font-heading text-seva-charcoal mb-2">{f.title}</h3>
              <p className="text-seva-charcoal-soft text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
