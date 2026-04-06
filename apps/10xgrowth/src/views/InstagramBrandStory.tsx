'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { Camera, Heart, Users, TrendingUp, Star, Instagram } from "lucide-react";
import Image from "next/image";
import spandanaImage from "@/assets/spandana.png";

export default function InstagramBrandStory() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[50vh] flex items-center justify-center overflow-hidden pt-20"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#E1306C]/90 to-[#833AB4]/80 z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Instagram Brand Story</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">Narrative-driven visual branding that builds deep audience trust.</p>
                </div>
            </motion.section>

            {/* About Spandana */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">Spandana Reddy</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-display">
                            I help founders and personal brands tell better stories on Instagram.
                            If you're looking for someone to manage your account or help you build a high-performance content strategy, let's talk.
                        </p>
                    <div className="flex gap-4">
                        <Button
                            asChild
                            className="bg-[#E1306C] hover:bg-[#C13584] rounded-full h-12 px-8"
                        >
                            <Link href="/#contact">
                                Contact Spandana
                            </Link>
                        </Button>
                    </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src={spandanaImage}
                                alt="Spandana Reddy"
                                className="w-full h-full object-cover object-top"
                                placeholder="blur"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                            <div className="flex items-center gap-3 text-[#E1306C]">
                                <Instagram size={32} />
                                <div>
                                    <p className="font-bold text-xl line-height-1 uppercase tracking-tight">Expert</p>
                                    <p className="text-sm text-muted-foreground">Social Strategist</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Instagram Services</h2>
                        <p className="text-lg text-muted-foreground">Everything you need to grow your community and brand.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Personal Branding", icon: Heart, desc: "Developing a unique voice and visual identity that resonates." },
                            { title: "Content Creation", icon: Camera, desc: "High-quality reels, posts, and stories that engage and convert." },
                            { title: "Community Management", icon: Users, desc: "Building and nurturing a loyal audience through engagement." },
                            { title: "Instagram Strategy", icon: TrendingUp, desc: "Data-driven roadmaps to reach your growth goals." },
                            { title: "Account Audits", icon: Star, desc: "Detailed analysis of your profile with actionable improvements." },
                            { title: "Ad Campaigns", icon: Instagram, desc: "Strategic Instagram advertising to reach new customers." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <item.icon className="text-[#E1306C] mb-6" size={32} />
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-8">Ready to Tell Your Brand Story?</h2>
                    <p className="text-xl text-muted-foreground mb-12">
                        Get a consultation and start building your Instagram presence today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button
                            asChild
                            className="bg-[#E1306C] hover:bg-[#C13584] h-16 px-10 rounded-full text-lg shadow-xl"
                        >
                            <Link href="/#contact">
                                Request a Consultation
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
