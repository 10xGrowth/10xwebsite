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
    color: '#5FA3D0',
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
    color: '#A78BFA',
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
    color: '#7AC19E',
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
    color: '#D4A373',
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
      className={`relative py-24 md:py-32 bg-[#134E4A] overflow-hidden ${inter.className}`}
    >
      <div className="absolute bottom-0 left-[20%] w-[40rem] h-[40rem] bg-[#5FA3D0]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6`}
          >
            Areas of Collective Prosperity
          </h2>
          <p className="text-lg text-[#F1F5F9]/70 max-w-2xl mx-auto">
            SaSarjan initiatives focus on four interconnected areas.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-10 hover:bg-white/10 transition-all duration-300 cursor-default"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${area.color}20` }}
              >
                <area.icon className="w-7 h-7" style={{ color: area.color }} />
              </div>

              <h3
                className={`${playfair.className} text-xl md:text-2xl font-bold text-white mb-4`}
              >
                {area.title}
              </h3>

              <p className="text-[#F1F5F9]/70 leading-relaxed mb-6">
                {area.description}
              </p>

              {/* Example tags */}
              <div className="flex flex-wrap gap-2">
                {area.examples.map((example) => (
                  <span
                    key={example}
                    className="px-3 py-1 text-sm rounded-full border text-white/70"
                    style={{
                      borderColor: `${area.color}30`,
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
