'use client';

import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <section className="py-28 px-6 bg-white relative overflow-hidden">
      {/* Subtle gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-slate-200" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif text-seva-charcoal leading-relaxed mb-10">
            &ldquo;India doesn&apos;t lack people who care.
            <br />
            <span className="text-seva-charcoal-soft">&nbsp;It lacks a way to act together.&rdquo;</span>
          </blockquote>

          <div className="max-w-2xl mx-auto space-y-6 text-seva-charcoal-soft text-base leading-relaxed">
            <p>
              Millions of Indians see problems around them every day — polluted rivers, schools
              without teachers, roads that kill. They want to help. But acting alone feels
              impossible, and nobody knows where to begin.
            </p>
            <p>
              <span className="text-seva-charcoal font-medium">SevaPremi</span> exists to change that.
              We connect people who <em className="text-[#A0404A] not-italic font-medium">see problems</em>,
              people who <em className="text-[#007D4F] not-italic font-medium">know solutions</em>,
              and people who are <em className="text-[#0056D6] not-italic font-medium">ready to act</em> — through
              a simple, powerful structure we call a <span className="text-seva-charcoal font-medium">Circle</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
