'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Sparkles, Building2, HandHeart, TreePine } from 'lucide-react';

const areas = [
  {
    icon: Sparkles,
    title: 'Human Potential Development',
    color: '#FFB347',
    gradient: 'from-[#FFB347]/20 to-transparent',
    accent: 'bg-[#FFB347]',
    description:
      'Helping individuals grow their skills, confidence, creativity, and purpose through learning and collaboration.',
    examples: [
      'Lifelong learning',
      'Mentorship',
      'Youth development',
      'Skill ecosystems',
    ],
  },
  {
    icon: Building2,
    title: 'Organization Potential Development',
    color: '#38BDF8',
    gradient: 'from-[#38BDF8]/20 to-transparent',
    accent: 'bg-[#38BDF8]',
    description:
      'Helping startups, businesses, and institutions unlock innovation and build sustainable growth.',
    examples: [
      'Entrepreneurship support',
      'Leadership development',
      'Organizational transformation',
      'Innovation ecosystems',
    ],
  },
  {
    icon: HandHeart,
    title: 'Community Potential Development',
    color: '#FF6B6B',
    gradient: 'from-[#FF6B6B]/20 to-transparent',
    accent: 'bg-[#FF6B6B]',
    description:
      'Encouraging citizens to collaborate and create solutions for local and global challenges.',
    examples: [
      'Community problem solving',
      'Volunteer networks',
      'Social innovation',
      'Civic engagement',
    ],
  },
  {
    icon: TreePine,
    title: 'Nature Regeneration',
    color: '#00D4AA',
    gradient: 'from-[#00D4AA]/20 to-transparent',
    accent: 'bg-[#00D4AA]',
    description:
      'Supporting initiatives that restore harmony between human activity and the natural world.',
    examples: [
      'Sustainable living',
      'Regenerative agriculture',
      'Environmental restoration',
      'Climate solutions',
    ],
  },
];

const AreasOfProsperity = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="areas"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[#FFB347]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-6 tracking-tight`}
          >
            Areas of Collective Prosperity
          </h2>
          <p className="text-xl text-[#B8B0D8] max-w-2xl mx-auto font-medium">
            We focus on interconnected pillars of development to foster a holistic ecosystem that thrives together.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              className="group relative bg-[#1A1040]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 md:p-12 overflow-hidden transition-all duration-500 cursor-default shadow-2xl"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * index }}
              whileHover={{ y: -8 }}
            >
              {/* Corner Accent Gradient */}
              <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${area.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-3xl`} />
              
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${area.accent} opacity-20 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Icon Container */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 shadow-lg relative"
                style={{ 
                  background: `linear-gradient(135deg, ${area.color}25, ${area.color}05)`,
                  border: `1px solid ${area.color}30`
                }}
              >
                <area.icon className="w-10 h-10" style={{ color: area.color }} />
                <div className={`absolute inset-0 blur-xl ${area.accent} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              </div>

              <h3
                className={`${playfair.className} text-2xl md:text-3xl font-bold text-[#F5F0FF] mb-6 tracking-tight leading-tight`}
              >
                {area.title}
              </h3>

              <p className="text-[#B8B0D8] leading-relaxed mb-10 text-lg font-medium">
                {area.description}
              </p>

              {/* Example tags/pills */}
              <div className="flex flex-wrap gap-3">
                {area.examples.map((example) => (
                  <span
                    key={example}
                    className="px-5 py-2 text-sm font-bold rounded-full border transition-all duration-300 hover:bg-white/5"
                    style={{
                      borderColor: `${area.color}40`,
                      color: area.color,
                      backgroundColor: `${area.color}10`,
                    }}
                  >
                    {example}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasOfProsperity;
