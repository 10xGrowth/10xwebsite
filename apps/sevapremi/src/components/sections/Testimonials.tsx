'use client';

import { motion } from 'framer-motion';

const quotes = [
  {
    quote:
      'I had this idea to make our Girivalam route plastic-free for years. SevaPremi helped me turn it into a real Circle with milestones. 47 people joined in the first week.',
    name: 'Meera R.',
    role: 'Circle Organizer — Zero Waste Girivalam',
    initials: 'MR',
    color: 'from-[#007D4F] to-[#38768B]',
  },
  {
    quote:
      'I wanted to help but didn\'t know how. I found the Accident-Free Auroville Circle, joined as a volunteer and have been showing up every weekend. It feels meaningful.',
    name: 'Ananya S.',
    role: 'Volunteer — Road Safety Circle',
    initials: 'AS',
    color: 'from-[#0056D6] to-[#38768B]',
  },
  {
    quote:
      'As someone who donates, I always worried about where the money goes. Here I can see the fund tracker and the milestone updates. That transparency is everything.',
    name: 'Karthik M.',
    role: 'Donor — Health Circles',
    initials: 'KM',
    color: 'from-[#7A4E7A] to-[#B97E9C]',
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">Community Voices</p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight">
            From people like you.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <motion.div
              key={q.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-seva-cream border border-slate-200 rounded-3xl p-8 flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Quote mark */}
              <div className="text-5xl font-bold text-slate-200 leading-none mb-4 font-serif">&ldquo;</div>
              <p className="text-seva-charcoal-soft text-sm leading-relaxed flex-1 mb-8 italic">
                {q.quote}
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${q.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {q.initials}
                </div>
                <div>
                  <div className="text-seva-charcoal text-sm font-semibold">{q.name}</div>
                  <div className="text-seva-charcoal/40 text-xs">{q.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
