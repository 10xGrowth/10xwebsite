'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { Target, Users, Code, PenTool, BarChart, Mic2, Rocket, Brain, Palette, Zap } from "lucide-react";

export default function GrowthStudio() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[50vh] flex items-center justify-center overflow-hidden pt-20"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF5722]/90 to-purple-900/80 z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Growth Studio as a Service</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">On-Demand Growth.</p>
                </div>
            </motion.section>

            {/* Intro */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Build When You Can Plug-In?</h2>
                    <p className="text-xl text-muted-foreground leading-relaxed font-light">
                        10xGrowth is a <span className="text-foreground font-semibold">Business Growth Accelerator</span>.
                        We provide a <span className="text-[hsl(var(--orange-action))] font-medium">handpicked pool of skilled professionals</span> and
                        <span className="text-[hsl(var(--orange-action))] font-medium"> dedicated studios</span> to accelerate your organization's growth.
                        Whether you need an individual expert or a high-performing team, we provide the right talent on-demand.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { title: "Vision & Implementation", icon: Rocket, desc: "Strategists, Project Managers, and Fractional CXOs to drive execution." },
                        { title: "Research & Innovation", icon: Brain, desc: "Market research, design thinking workshops, and MVP development." },
                        { title: "Tech Studio", icon: Code, desc: "Full-stack development, mobile apps, DevOps, and CTO services." },
                        { title: "AI Studio", icon: Zap, desc: "AI strategy, chatbots, automation, and predictive analytics." },
                        { title: "Data Studio", icon: BarChart, desc: "Data scraping, analysis, dashboards, and storytelling." },
                        { title: "Content Studio", icon: PenTool, desc: "Blogs, newsletters, video scripts, and multi-lingual content." },
                        { title: "Visual Studio", icon: Palette, desc: "Graphic design, video editing, branding, and UI/UX." },
                        { title: "Outreach Studio", icon: Mic2, desc: "Campaigns, influencer marketing, and ad management." },
                        { title: "HR Studio", icon: Users, desc: "Hiring, training, onboarding, and culture building." },
                    ].map((studio, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                        >
                            <div className="w-14 h-14 bg-[#FF5722]/10 text-[#FF5722] rounded-xl flex items-center justify-center mb-6">
                                <studio.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{studio.title}</h3>
                            <p className="text-muted-foreground">{studio.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Why GSaaS */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-16 items-center">
                    <div className="flex-1">
                        <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop" alt="Teamwork" className="rounded-2xl shadow-2xl opacity-90" />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-6">Flexible Engagement Models</h2>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#FF5722] flex items-center justify-center font-bold">1</div>
                                <div>
                                    <h3 className="font-bold text-xl mb-1">Minimum Commitment</h3>
                                    <p className="text-white/60">Start with just 3 months. Scale up or down as needed.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#FF5722] flex items-center justify-center font-bold">2</div>
                                <div>
                                    <h3 className="font-bold text-xl mb-1">Top Talent Access</h3>
                                    <p className="text-white/60">Access to 5,000+ candidates, consultants, and trainers globally.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#FF5722] flex items-center justify-center font-bold">3</div>
                                <div>
                                    <h3 className="font-bold text-xl mb-1">AI-Enabled</h3>
                                    <p className="text-white/60">Our studios leverage the latest AI tools for maximum efficiency.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-8">Let's Co-Create Your Future</h2>
                    <p className="text-xl text-muted-foreground mb-12">
                        Ready to explore how our Talent Studio as a Service can help your organization grow?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button
                            asChild
                            className="bg-[#FF5722] hover:bg-[#F4511E] h-16 px-10 rounded-full text-lg shadow-xl"
                        >
                            <Link href="/#contact">
                                Book a Discovery Meeting
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}