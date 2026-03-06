import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, Search, MousePointerClick, PieChart, Repeat, ArrowUpRight } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function PerformanceMarketing() {
    return (
        <div className="min-h-screen bg-white">
            <SEO
                title="Performance Marketing | 10xGrowth"
                description="Data-driven performance marketing campaigns that generate qualified leads and measurable ROI. SEO, paid media, and conversion optimization."
                url="https://10xgrowth.com/services/performance-marketing"
            />
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[50vh] flex items-center justify-center overflow-hidden"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#E91E63]/90 to-purple-900/80 z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Revenue Focused Performance Marketing</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">Stop Paying for Traffic. Start Investing in Results.</p>
                </div>
            </motion.section>

            {/* The Problem/Solution */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    <div className="flex-1">
                        <h2 className="text-3xl font-display font-bold mb-6">Vanity Metrics Are Dead.</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            Likes, shares, and impressions don't pay the bills. In today's competitive landscape, every marketing dollar must be accountable.
                        </p>
                        <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-r-xl mb-8">
                            <p className="font-medium text-red-800">
                                "Half the money I spend on advertising is wasted; the trouble is I don't know which half."
                            </p>
                            <p className="text-sm text-red-600 mt-2">— John Wanamaker</p>
                        </div>
                        <p className="text-lg font-bold">We solve exactly this.</p>
                    </div>
                    <div className="flex-1 space-y-8">
                        {[
                            { title: "Data-Driven Strategy", desc: "We don't guess. We analyze, opportunities, and execute based on hard data." },
                            { title: "Full-Funnel Optimization", desc: "From the first click to the final sale, and repeat purchases. We fix leaking buckets." },
                            { title: "Creative That Converts", desc: "Art meets Science. High-performing visuals and copy that demand action." }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="mt-1"><div className="w-8 h-8 rounded-full bg-[#E91E63] text-white flex items-center justify-center font-bold">{i + 1}</div></div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-display font-bold text-center mb-16">Our Performance Stack</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Paid Social (Meta/LinkedIn)", icon: TrendingUp, desc: "Laser-targeted campaigns to reach your ideal customer personas." },
                            { title: "Google Ads (PPC)", icon: MousePointerClick, desc: "Capture high-intent demand exactly when they are searching." },
                            { title: "SEO & Content", icon: Search, desc: "Building long-term organic authority and traffic assets." },
                            { title: "Conversion Rate Optimization", icon: Target, desc: "Turning more of your current visitors into paying customers." },
                            { title: "Analytics & Attribution", icon: PieChart, desc: "Crystal clear reporting. Know your CAC, ROAS, and LTV." },
                            { title: "Retention Marketing", icon: Repeat, desc: " maximizing LTV through email and remarketing." }
                        ].map((icon, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <icon.icon className="w-10 h-10 text-[#E91E63] mb-6" />
                                <h3 className="text-xl font-bold mb-3">{icon.title}</h3>
                                <p className="text-white/60">{icon.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-16">The Growth Loop</h2>
                <div className="relative">
                    {/* Simple timeline/process visual */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 hidden md:block" />
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {["Audit & Setup", "Test & Launch", "Scale Winners", "Optimize"].map((step, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl border shadow-lg text-center">
                                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 scale-110 border-4 border-white shadow-sm">
                                    {i + 1}
                                </div>
                                <h3 className="font-bold text-lg">{step}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gray-50 text-center">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">Stop Guessing. Start Growing.</h2>
                    <p className="text-xl text-muted-foreground mb-10">
                        Get a free audit of your current ad account and finding wasted spend.
                    </p>
                    <Button
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-[#E91E63] hover:bg-[#D81B60] h-14 px-10 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
                    >
                        Get My Free Audit <ArrowUpRight className="ml-2" />
                    </Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}