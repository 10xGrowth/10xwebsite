'use client';

import React from 'react';
import { Playfair_Display, Inter } from 'next/font/google';
import Link from 'next/link';
import { initiatives } from '@/data/initiativesData';

const playfair = Playfair_Display({ subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

const Initiatives = () => {
    return (
        <section id="initiatives" className={`py-24 bg-gradient-to-b from-[#0F172A] via-[#1A4D6F] to-[#FDFBF7] relative overflow-hidden ${inter.className}`}>
            {/* Soft Journey Glows */}
            <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-blue-50/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-[#7AC19E]/5 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_25s_ease-in-out_infinite]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 ${playfair.className}`}>
                        Growing Multiple Ecosystems
                    </h2>
                    <p className="text-lg text-[#F1F5F9]/90 leading-relaxed font-light">
                        Each initiative strengthens the others — creating value that flows across the entire network.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {initiatives.map((item) => {
                        const href = item.isInternalPage
                            ? `/initiatives/${item.slug}`
                            : `/initiatives/${item.slug}`;

                        // We wrap the whole card content in a Link if it's clickable
                        // But originally only "Visit" was the link. 
                        // User request: "Clicking a card should open a dedicated placeholder detail page"
                        // So the whole card should probably be clickable or at least have a clear action

                        return (
                            <div
                                key={item.id}
                                className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col h-full border border-gray-100/80"
                            >
                                {/* Consistent Brand Color Top Border */}
                                <div className="h-1.5 w-full bg-[#1A4D6F]" />

                                <div className="p-8 flex-1 flex flex-col relative z-10">
                                    <div className="text-4xl mb-6">{item.icon}</div>

                                    <h3 className={`text-xl font-bold text-[#1A4D6F] mb-1 ${playfair.className}`}>
                                        {item.title}
                                    </h3>
                                    <p className="text-sm font-medium text-[#2C5F85] mb-4">
                                        {item.subtitle}
                                    </p>
                                    <p className="text-[#2D3748]/70 text-sm leading-relaxed mb-8 flex-1">
                                        {item.description}
                                    </p>

                                    <div className="mt-auto">
                                        <Link
                                            href={href}
                                            className="inline-flex items-center text-[#1A4D6F] font-bold text-sm hover:text-[#0f2d42] transition-colors group/link"
                                        >
                                            Learn More
                                            <svg className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};

export default Initiatives;
