'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Megaphone, HandHeart, Building2, ArrowRight } from 'lucide-react';

const personas = [
  {
    icon: Megaphone,
    role: 'Organizer',
    tagline: 'You lead.',
    description:
      'You see a problem and want to do something about it. You have the vision, the energy, and the willingness to rally people. SevaPremi gives you structure, visibility and tools.',
    how: 'Create a Circle, set milestones, recruit members, post updates, raise funds.',
    href: '/circles/create',
    cta: 'Start Your Circle',
    color: 'text-seva-primary',
    border: 'border-seva-primary/25',
    bg: 'bg-seva-primary/10',
    gradient: 'from-seva-primary/15 to-transparent',
    ctaBg: 'bg-seva-primary hover:bg-seva-primary-hover',
  },
  {
    icon: Heart,
    role: 'Volunteer',
    tagline: 'You show up.',
    description:
      'You have time, skills or both — and you want to use them for something meaningful. Browse Circles near you, find a cause that resonates, and join with one click.',
    how: 'Browse by cause or location, join a Circle, earn points for every contribution.',
    href: '/circles',
    cta: 'Find a Circle',
    color: 'text-seva-secondary',
    border: 'border-seva-secondary/25',
    bg: 'bg-seva-secondary/10',
    gradient: 'from-seva-secondary/15 to-transparent',
    ctaBg: 'bg-seva-secondary hover:bg-seva-secondary-hover',
  },
  {
    icon: HandHeart,
    role: 'Donor',
    tagline: 'You fund.',
    description:
      'You want your money to create real impact — not disappear into an opaque system. Every Circle has a transparent fund tracker. You see exactly what your donation achieves.',
    how: 'Donate to specific Circles, track spending against milestones, see impact directly.',
    href: '/circles',
    cta: 'Support a Cause',
    color: 'text-amber-400',
    border: 'border-amber-500/25',
    bg: 'bg-amber-500/10',
    gradient: 'from-amber-500/15 to-transparent',
    ctaBg: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    icon: Building2,
    role: 'NGO',
    tagline: 'You multiply.',
    description:
      'You already do this work. SevaPremi gives you a platform to organize multiple Circles, show your track record, recruit volunteers at scale and build credibility.',
    how: 'Manage multiple Circles, build an organizational profile, connect with donors.',
    href: '/signup',
    cta: 'Register Your NGO',
    color: 'text-violet-400',
    border: 'border-violet-500/25',
    bg: 'bg-violet-500/10',
    gradient: 'from-violet-500/15 to-transparent',
    ctaBg: 'bg-violet-500 hover:bg-violet-600',
  },
];

export default function ForWho() {
  return (
    <section className="py-28 px-6 bg-[#0A0A12]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 font-semibold text-sm uppercase tracking-widest mb-4">The Changemakers</p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            Everyone has a role.
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            SevaPremi&apos;s Changemakers Directory connects people by what they do — organizers,
            volunteers, donors and NGOs — each contributing their unique strength.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {personas.map((p, i) => (
            <motion.div
              key={p.role}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative bg-gradient-to-b ${p.gradient} border ${p.border} rounded-3xl p-8 flex flex-col group hover:border-opacity-50 transition-all duration-300`}
            >
              <div className="flex items-start gap-5 mb-5">
                <div className={`w-14 h-14 rounded-2xl ${p.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  <p.icon className={`h-6 w-6 ${p.color}`} />
                </div>
                <div>
                  <span className={`text-xs font-bold ${p.color} uppercase tracking-widest`}>{p.role}</span>
                  <h3 className="text-2xl font-bold font-heading text-white">{p.tagline}</h3>
                </div>
              </div>

              <p className="text-white/45 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>

              <div className={`${p.bg} rounded-xl p-3 border ${p.border} mb-6`}>
                <p className="text-white/60 text-xs leading-relaxed">
                  <span className={`font-semibold ${p.color}`}>How: </span>{p.how}
                </p>
              </div>

              <Link
                href={p.href}
                className={`inline-flex items-center justify-center gap-2 ${p.ctaBg} text-white px-6 py-3 rounded-full font-semibold text-sm transition-all hover:-translate-y-0.5`}
              >
                {p.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
