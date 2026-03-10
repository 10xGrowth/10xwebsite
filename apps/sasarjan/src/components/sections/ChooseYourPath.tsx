'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Rocket,
  GraduationCap,
  Briefcase,
  HeartHandshake,
  Building,
  BadgeDollarSign,
} from 'lucide-react';

const paths = [
  {
    icon: Rocket,
    title: 'Entrepreneurs',
    description:
      'Launch ideas, find collaborators, and build impactful ventures.',
    color: '#5FA3D0',
  },
  {
    icon: GraduationCap,
    title: 'Students & Youth',
    description:
      'Learn real-world skills, participate in projects, and discover your potential.',
    color: '#7AC19E',
  },
  {
    icon: Briefcase,
    title: 'Professionals & Experts',
    description:
      'Share knowledge, mentor others, and collaborate on meaningful initiatives.',
    color: '#A78BFA',
  },
  {
    icon: HeartHandshake,
    title: 'Volunteers',
    description:
      'Contribute your time and skills to projects that improve communities.',
    color: '#E879A8',
  },
  {
    icon: Building,
    title: 'Organizations',
    description:
      'Partner with innovators and communities to address important challenges.',
    color: '#D4A373',
  },
  {
    icon: BadgeDollarSign,
    title: 'Investors & Donors',
    description:
      'Support initiatives that create lasting social and economic value.',
    color: '#F59E0B',
  },
];

const ChooseYourPath = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="choose-your-path"
      ref={ref}
      className={`relative py-24 md:py-32 bg-gradient-to-b from-[#1A4D6F] to-[#F8FAFC] overflow-hidden ${inter.className}`}
    >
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
            Choose Your Path
          </h2>
          <p className="text-lg text-[#F1F5F9]/70 max-w-2xl mx-auto">
            People participate in SaSarjan in many different ways.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((path, index) => (
            <motion.div
              key={path.title}
              className="group relative bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-default"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -6 }}
            >
              {/* Accent bar */}
              <div
                className="absolute top-0 left-8 right-8 h-1 rounded-b-full opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: path.color }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${path.color}15` }}
              >
                <path.icon
                  className="w-6 h-6"
                  style={{ color: path.color }}
                />
              </div>

              <h3
                className={`${playfair.className} text-xl font-bold text-[#1A4D6F] mb-3`}
              >
                {path.title}
              </h3>

              <p className="text-[#2D3748]/70 leading-relaxed text-sm">
                {path.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseYourPath;
