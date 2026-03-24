'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

const showcases = [
  {
    title: 'Accident Free Auroville',
    description:
      'A community-driven initiative making Auroville roads safer through practical solutions, awareness, and collaborative action.',
    href: '/initiatives/accident-free-auroville',
    tag: 'Community Safety',
    color: '#7AC19E',
  },
  {
    title: 'The Collective Path of Humanity',
    description:
      'A book exploring how collective intelligence and co-creation can address complex global challenges and shape a resilient future.',
    href: '/initiatives/collective-path-of-humanity',
    tag: 'Knowledge Sharing',
    color: '#5FA3D0',
  },
  {
    title: 'Child Friendly Village',
    description:
      'A co-created commitment to nurture every child — from infancy through adolescence — across health, education, safety, and opportunity.',
    href: '/initiatives/child-friendly-village',
    tag: 'Child Well-being',
    color: '#E8783A',
  },
];

const examples = [
  'Youth skill development initiatives',
  'Community improvement projects',
  'Innovation collaborations',
  'Knowledge sharing circles',
  'Social entrepreneurship programs',
];

const CoCreationInAction = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="co-creation"
      ref={ref}
      className={`relative py-24 md:py-32 bg-white overflow-hidden ${inter.className}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A4D6F] mb-6`}
          >
            Co-Creation in Action
          </h2>
          <p className="text-lg text-[#2D3748]/70 max-w-2xl mx-auto">
            Across different communities, SaSarjan initiatives bring people together to
            work on meaningful challenges.
          </p>
        </motion.div>

        {/* Featured initiative cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {showcases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              whileHover={{ y: -4 }}
            >
              <Link
                href={item.href}
                className="group block h-full border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#5FA3D0]/30 transition-all duration-300"
              >
                <span
                  className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-4"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  {item.tag}
                </span>

                <h3
                  className={`${playfair.className} text-xl font-bold text-[#1A4D6F] mb-3`}
                >
                  {item.title}
                </h3>

                <p className="text-[#2D3748]/70 leading-relaxed mb-4 text-sm">
                  {item.description}
                </p>

                <span className="inline-flex items-center text-[#5FA3D0] text-sm font-medium group-hover:gap-2 transition-all">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Example list */}
        <motion.div
          className="bg-[#F8FAFC] rounded-2xl p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-sm font-semibold text-[#5FA3D0] uppercase tracking-wider mb-4">
            Growing Initiatives
          </p>
          <div className="flex flex-wrap gap-3">
            {examples.map((example) => (
              <span
                key={example}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-[#2D3748]/80"
              >
                {example}
              </span>
            ))}
          </div>
          <p className="mt-6 text-[#2D3748]/60 text-sm italic">
            Each initiative grows through collaboration and shared purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CoCreationInAction;
