'use client';

import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <section className="py-28 px-6 bg-[#0A0A12] relative overflow-hidden">
      {/* Subtle gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-white/10" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-heading text-white/80 leading-relaxed mb-10">
            &ldquo;India doesn&apos;t lack people who care.
            <br />
            <span className="text-white/40">It lacks a way to act together.&rdquo;</span>
          </blockquote>

          <div className="max-w-2xl mx-auto space-y-6 text-white/40 text-base leading-relaxed">
            <p>
              Millions of Indians see problems around them every day — polluted rivers, schools
              without teachers, roads that kill. They want to help. But acting alone feels
              impossible, and nobody knows where to begin.
            </p>
            <p>
              <span className="text-white/70 font-medium">SevaPremi</span> exists to change that.
              We connect people who <em className="text-rose-400/80 not-italic font-medium">see problems</em>,
              people who <em className="text-emerald-400/80 not-italic font-medium">know solutions</em>,
              and people who are <em className="text-seva-primary/80 not-italic font-medium">ready to act</em> — through
              a simple, powerful structure we call a <span className="text-white/70 font-medium">Circle</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
