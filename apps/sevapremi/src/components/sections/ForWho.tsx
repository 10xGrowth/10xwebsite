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
    color: 'text-[#0056D6]',
    border: 'border-[#0056D6]/25',
    bg: 'bg-[#0056D6]/10',
    gradient: 'from-[#0056D6]/8 to-transparent',
    ctaBg: 'bg-[#0056D6] hover:bg-[#0047B8]',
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
    color: 'text-[#007D4F]',
    border: 'border-[#007D4F]/25',
    bg: 'bg-[#007D4F]/10',
    gradient: 'from-[#007D4F]/8 to-transparent',
    ctaBg: 'bg-[#007D4F] hover:bg-[#006640]',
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
    color: 'text-[#8B8B00]',
    border: 'border-[#ECEC2B]/40',
    bg: 'bg-[#ECEC2B]/15',
    gradient: 'from-[#ECEC2B]/10 to-transparent',
    ctaBg: 'bg-[#D4A017] hover:bg-[#B88A14]',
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
    color: 'text-[#7A4E7A]',
    border: 'border-[#B97E9C]/25',
    bg: 'bg-[#B97E9C]/10',
    gradient: 'from-[#B97E9C]/8 to-transparent',
    ctaBg: 'bg-[#7A4E7A] hover:bg-[#653965]',
  },
];

export default function ForWho() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#7A4E7A] font-semibold text-sm uppercase tracking-widest mb-4">The Changemakers</p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight mb-4">
            Everyone has a role.
          </h2>
          <p className="text-seva-charcoal-soft text-lg max-w-2xl mx-auto leading-relaxed">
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
              className={`relative bg-white bg-gradient-to-b ${p.gradient} border ${p.border} rounded-3xl p-8 flex flex-col group hover:shadow-md transition-all duration-300`}
            >
              <div className="flex items-start gap-5 mb-5">
                <div className={`w-14 h-14 rounded-2xl ${p.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  <p.icon className={`h-6 w-6 ${p.color}`} />
                </div>
                <div>
                  <span className={`text-xs font-bold ${p.color} uppercase tracking-widest`}>{p.role}</span>
                  <h3 className="text-2xl font-bold font-heading text-seva-charcoal">{p.tagline}</h3>
                </div>
              </div>

              <p className="text-seva-charcoal-soft text-sm leading-relaxed mb-4 flex-1">{p.description}</p>

              <div className={`${p.bg} rounded-xl p-3 border ${p.border} mb-6`}>
                <p className="text-seva-charcoal text-xs leading-relaxed">
                  <span className={`font-semibold ${p.color}`}>How: </span>{p.how}
                </p>
              </div>

              <Link
                href={p.href}
                className={`inline-flex items-center justify-center gap-2 ${p.ctaBg} text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5`}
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
