'use client';

import React from 'react';
import { initiatives } from '@/data/initiativesData';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function InitiativePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = React.use(params);
    const initiative = initiatives.find((i) => i.slug === slug);

    if (!initiative) {
        notFound();
    }

    return (
        <main className={`min-h-screen bg-[#0F0A2A] pt-32 pb-24 px-6 relative overflow-hidden ${inter.className}`}>
            {/* ── Background Elements ── */}
            <div className="absolute top-[10%] left-[-5%] w-[40rem] h-[40rem] bg-[#FF6B6B]/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-[10%] right-[-5%] w-[35rem] h-[35rem] bg-[#00D4AA]/5 rounded-full blur-[120px] pointer-events-none" />
            
            {/* Animated Constellation logic could be added here too, but keeping it focused */}

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <Link 
                        href="/#ecosystem" 
                        className="inline-flex items-center gap-2 text-[#B8B0D8] hover:text-[#FF6B6B] transition-colors font-medium group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Back to Ecosystem
                    </Link>
                </motion.div>

                {/* Hero Section of the detail page */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-7xl mb-8 flex justify-center"
                    >
                        <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">
                            {initiative.icon}
                        </div>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className={`text-4xl md:text-6xl font-bold text-[#F5F0FF] mb-6 tracking-tight ${playfair.className}`}
                    >
                        {initiative.title}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 text-[#FF6B6B] text-sm font-semibold uppercase tracking-wider mb-8"
                    >
                        <Sparkles className="w-4 h-4" />
                        {initiative.subtitle}
                    </motion.div>
                </div>

                {/* Content Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B6B]/20 to-[#00D4AA]/20 rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000" />
                    
                    <div className="relative bg-[#1A1040]/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 md:p-16 shadow-2xl">
                        <div className="prose prose-invert prose-lg max-w-none">
                            <p className="text-[#F5F0FF] text-xl md:text-2xl leading-relaxed font-light mb-12 italic">
                                "{initiative.detailDescription || initiative.description}"
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 pt-12 border-t border-white/5">
                                <div>
                                    <h3 className={`text-2xl font-bold text-[#F5F0FF] mb-4 ${playfair.className}`}>Our Mission</h3>
                                    <p className="text-[#B8B0D8] leading-relaxed">
                                        We aim to foster a collaborative environment where this initiative can thrive and create lasting impact through collective intelligence and shared resources.
                                    </p>
                                </div>
                                <div>
                                    <h3 className={`text-2xl font-bold text-[#F5F0FF] mb-4 ${playfair.className}`}>Get Involved</h3>
                                    <p className="text-[#B8B0D8] leading-relaxed">
                                        Whether you are a developer, a subject matter expert, or a curious changemaker, there is a place for you to contribute to this ecosystem.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 flex justify-center">
                            {initiative.externalLink ? (
                                <Link 
                                    href={initiative.externalLink}
                                    target="_blank"
                                    className="inline-flex items-center gap-3 px-10 py-5 bg-[#FF6B6B] text-[#0F0A2A] rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,107,107,0.4)] hover:shadow-[0_0_30px_rgba(255,107,107,0.6)] hover:-translate-y-1 transition-all duration-300"
                                >
                                    Visit Platform
                                    <ExternalLink className="w-5 h-5" />
                                </Link>
                            ) : (
                                <button
                                    disabled
                                    className="px-10 py-5 bg-white/5 border border-white/10 text-[#B8B0D8] rounded-full font-bold text-lg cursor-not-allowed"
                                >
                                    Coming Soon
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
                
                {/* Footer Navigation */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="mt-24 text-center"
                >
                    <p className="text-[#B8B0D8] mb-8 font-medium italic opacity-60">
                        "Part of a larger vision for collective prosperity."
                    </p>
                </motion.div>
            </div>
        </main>
    );
}
