'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, Sparkles, MapPin } from 'lucide-react';
import { useContact } from '@/hooks/use-contact';
import { playfair, inter } from '@/data/fonts';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const { mutate: submitContact, isPending: isSubmitting } = useContact();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error on input
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) return; // Silent fail for bots

    if (validateForm()) {
      submitContact(
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject || undefined,
          message: formData.message,
        },
        {
          onSuccess: () => {
            setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
          },
        }
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className={`min-h-screen bg-[#0F0A2A] text-[#F5F0FF] ${inter.className} selection:bg-[#FF6B6B]/30`}>
      {/* ── Ethereal Background Glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#FF6B6B]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#00D4AA]/5 rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-[#A78BFA]/10 rounded-full blur-[100px]" />
      </div>

      <main className="relative z-10 pt-32 pb-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* ── Header Section ── */}
            <div className="text-center mb-20">
              <motion.div
                 variants={itemVariants}
                 className="mb-8 inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl group hover:border-[#FF6B6B]/40 transition-colors shadow-2xl"
              >
                 <Sparkles className="w-4 h-4 text-[#FF6B6B]" />
                 <span className="text-xs font-semibold tracking-[0.2em] uppercase opacity-80">
                   Get in Touch
                 </span>
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className={`${playfair.className} text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight`}
              >
                Let&apos;s Build <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] to-[#FFB347]">Collective Prosperity</span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="text-lg md:text-xl text-[#B8B0D8] max-w-2xl mx-auto leading-relaxed font-light opacity-90"
              >
                Whether you have a question, a partnership idea, or simply want to say hello, 
                our ecosystem is open to pioneers of growth.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              {/* ── Contact Info Cards ── */}
              <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
                <div className="p-8 rounded-[2rem] bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-3xl hover:bg-white/[0.07] transition-all duration-500 group shadow-2xl">
                  <div className="flex gap-6 items-start">
                    <div className="p-4 rounded-2xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 group-hover:bg-[#FF6B6B]/20 transition-colors">
                      <Mail className="w-6 h-6 text-[#FF6B6B]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                      <p className="text-[#B8B0D8] text-base leading-relaxed mb-4">Our dedicated team is ready to assist your journey.</p>
                      <a href="mailto:connect@sasarjan.com" className="text-[#FF6B6B] font-medium hover:underline tracking-wide">connect@sasarjan.com</a>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-[2rem] bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-3xl hover:bg-white/[0.07] transition-all duration-500 group shadow-2xl">
                  <div className="flex gap-6 items-start">
                    <div className="p-4 rounded-2xl bg-[#00D4AA]/10 border border-[#00D4AA]/20 group-hover:bg-[#00D4AA]/20 transition-colors">
                      <MapPin className="w-6 h-6 text-[#00D4AA]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Visit Our Center</h3>
                      <address className="not-italic text-[#B8B0D8] text-base leading-relaxed">
                        D1101, Shree Krishna Complex,<br />
                        Western Express Highway,<br />
                        Borivali East, Mumbai – 066.
                      </address>
                    </div>
                  </div>
                </div>

                {/* Subtle Visual Element */}
                <div className="hidden lg:block pt-12 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF6B6B]/20 to-transparent blur-3xl -z-10 rounded-full" />
                   <p className="text-sm font-medium text-white/40 tracking-[0.3em] uppercase rotate-90 origin-left mt-24 translate-x-4">
                     Co-Creating Together
                   </p>
                </div>
              </motion.div>

              {/* ── Contact Form ── */}
              <motion.div variants={itemVariants} className="lg:col-span-7">
                <div className="p-8 md:p-12 rounded-[2.5rem] bg-[#1A1040]/40 border border-white/10 backdrop-blur-3xl relative overflow-hidden shadow-2xl shadow-black/40">
                  {/* Form Glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B6B]/5 blur-[100px] -z-10" />

                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {/* Honeypot */}
                    <div style={{ display: 'none' }}>
                      <input
                        type="text"
                        name="honeypot"
                        value={formData.honeypot}
                        onChange={handleChange}
                        autoComplete="off"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label htmlFor="name" className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#FF6B6B]/40 focus:border-[#FF6B6B]/50 transition-all placeholder:text-white/20"
                        />
                        {errors.name && <span className="text-xs text-[#FF6B6B] block pl-1">{errors.name}</span>}
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="email" className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#FF6B6B]/40 focus:border-[#FF6B6B]/50 transition-all placeholder:text-white/20"
                        />
                        {errors.email && <span className="text-xs text-[#FF6B6B] block pl-1">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="subject" className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What is this regarding?"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#FF6B6B]/40 focus:border-[#FF6B6B]/50 transition-all placeholder:text-white/20"
                      />
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="message" className="text-xs font-bold text-white/50 uppercase tracking-widest pl-1">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your thoughts with us..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#FF6B6B]/40 focus:border-[#FF6B6B]/50 transition-all placeholder:text-white/20 resize-none"
                      ></textarea>
                      {errors.message && <span className="text-xs text-[#FF6B6B] block pl-1">{errors.message}</span>}
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full group relative px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 overflow-hidden transition-all active:scale-[0.98] disabled:opacity-70"
                      >
                         <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B6B] to-[#E8507A] transition-transform duration-500 scale-105 group-hover:scale-100" />
                         <div className="relative z-10 flex items-center gap-2">
                           {isSubmitting ? (
                             <>
                               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                               <span>Sending...</span>
                             </>
                           ) : (
                             <>
                               <span>Send Message</span>
                               <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                             </>
                           )}
                         </div>
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* ── Map Section ── */}
      <section className="relative py-24 bg-[#0F0A2A] border-t border-white/5">
        <div className="container mx-auto px-6">
          <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="max-w-6xl mx-auto rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl h-[450px] relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.131150000608!2d72.8629423!3d19.233115200000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b0d000add9f5%3A0x9f66cbe430782b98!2sShree%20Krishna%20Complex%20(Borivali%20East)!5e0!3m2!1sen!2sin!4v1769505988659!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full transition-opacity duration-1000"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
