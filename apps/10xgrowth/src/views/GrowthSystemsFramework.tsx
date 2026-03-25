'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import {
    Settings,
    DollarSign,
    Rocket,
    ArrowRight,
    CheckCircle2,
    TrendingUp,
    Users,
    Briefcase,
    Zap
} from "lucide-react";
import ceoImage from "@/assets/ceo.png";

export default function GrowthSystemsFramework() {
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
                        backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/70" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">
                            Systems Beat <br />
                            <span className="text-[hsl(var(--orange-action))]">Hustle.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-light">
                            I help founders build scalable growth engines — so revenue compounds on its own momentum, not on heroic effort.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center text-sm md:text-base font-semibold text-[hsl(var(--orange-action))]">
                            <span className="flex items-center gap-2"><Zap size={20} /> Growth Accelerator at 10xGrowth</span>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* The Challenge */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">The Challenge</h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">Why Ambitious Businesses Hit a Growth Ceiling</h3>
                            <p className="text-lg text-muted-foreground mb-6">
                                Most growth-stage companies don&apos;t stall because of a bad product or a lazy team. They stall because:
                            </p>

                            <ul className="space-y-4 mb-8">
                                {[
                                    "Growth depends on the founder's personal hustle — not a repeatable system",
                                    "Marketing and sales are disconnected — leads fall through the gaps",
                                    "No clear ICP or messaging, so every deal feels like a custom sale",
                                    "Revenue is lumpy — a few big wins that don't compound"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="mt-1 bg-red-100 p-1 rounded-full">
                                            <div className="w-2 h-2 bg-red-500 rounded-full" />
                                        </div>
                                        <span className="text-slate-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-sm">
                                <p className="text-xl font-semibold text-slate-800 italic">
                                    &ldquo;The problem isn&apos;t effort. It&apos;s that effort isn&apos;t building anything that lasts.&rdquo;
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-[hsl(var(--orange-action))] rounded-3xl rotate-3 opacity-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                                alt="Growth Dashboard"
                                className="relative rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* The Shift */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[hsl(var(--orange-action))] opacity-5 skew-x-12"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">The Shift</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">From Hustle to Compounding Growth</h3>
                        <p className="text-xl text-gray-300">
                            The businesses that scale fastest have one thing in common: they build systems, not campaigns.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Growth Systems",
                                desc: "Repeatable processes that produce predictable outputs — leads, revenue, retention — every month without heroics.",
                                icon: Settings
                            },
                            {
                                title: "Revenue Strategy",
                                desc: "Clarity on the highest-leverage revenue levers, and a playbook to activate them consistently.",
                                icon: DollarSign
                            },
                            {
                                title: "Go-to-Market",
                                desc: "A GTM motion that finds PMF faster and turns it into a compounding acquisition engine.",
                                icon: Rocket
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <div className="w-16 h-16 bg-[hsl(var(--orange-action))] rounded-2xl flex items-center justify-center mb-6 text-white text-3xl shadow-lg shadow-orange-500/20">
                                    <item.icon size={32} />
                                </div>
                                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                                <p className="text-gray-300 text-lg leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Ajay */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative order-2 lg:order-1 max-w-sm mx-auto"
                        >
                            <div className="absolute -inset-4 bg-[hsl(var(--orange-action))] rounded-full opacity-5 blur-3xl"></div>
                            <div className="relative rounded-2xl shadow-2xl overflow-hidden aspect-[4/5] mb-6">
                                <Image
                                    src={ceoImage}
                                    alt="Happy Ajay"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 text-center relative z-10">
                                <p className="font-display font-bold text-2xl text-slate-900">Happy Ajay</p>
                                <p className="text-[hsl(var(--orange-action))] font-medium">Growth Accelerator at 10xGrowth</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 lg:order-2"
                        >
                            <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">Why Ajay</h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">No Decks Without Execution. <br />No Advice Without Action.</h3>

                            <div className="space-y-6">
                                {[
                                    "Built and scaled multiple businesses from zero to revenue",
                                    "Worked hands-on with 50+ founders across D2C, SaaS, and services",
                                    "Founder of 10xGrowth — the platform behind these pages",
                                    "Deep operator experience across GTM, sales systems, and retention",
                                    "Every engagement ends with a running system, not a strategy deck"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <CheckCircle2 className="text-[hsl(var(--orange-action))] shrink-0 mt-1" size={24} />
                                        <p className="text-lg text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 p-6 bg-slate-50 rounded-xl border border-slate-200">
                                <p className="text-2xl font-display font-bold text-slate-900 text-center">
                                    &ldquo;I don&apos;t sell strategy. I build the machine with you.&rdquo;
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Offerings */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">Core Offerings</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Three Ways I Help Businesses Accelerate Growth</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-2 bg-[hsl(var(--orange-action))]"></div>
                            <div className="p-8">
                                <div className="text-6xl font-display font-bold text-slate-100 mb-4 group-hover:text-[hsl(var(--orange-action))/10] transition-colors">01</div>
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">Growth System Design</h4>
                                <p className="text-slate-600 mb-6 font-medium">A growth engine that runs without you.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> Full audit of your current growth motion</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> Design and build of the missing system layer</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> Metrics and rhythms to keep it compounding</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;Growth that requires the founder&apos;s presence every day isn&apos;t a system — it&apos;s a job.&rdquo;</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-2 bg-[hsl(var(--blue-tech))]"></div>
                            <div className="p-8">
                                <div className="text-6xl font-display font-bold text-slate-100 mb-4 group-hover:text-[hsl(var(--blue-tech))/10] transition-colors">02</div>
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">Revenue Strategy</h4>
                                <p className="text-slate-600 mb-6 font-medium">Find the money you&apos;re leaving on the table.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> ICP definition and segment prioritization</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> Pricing and packaging optimization</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> Expansion and retention revenue playbook</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;Revenue strategy is not a spreadsheet. It&apos;s knowing exactly who to sell what, at what price, and in what order.&rdquo;</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-2 bg-[hsl(var(--green-growth))]"></div>
                            <div className="p-8">
                                <div className="text-6xl font-display font-bold text-slate-100 mb-4 group-hover:text-[hsl(var(--green-growth))/10] transition-colors">03</div>
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">Go-to-Market</h4>
                                <p className="text-slate-600 mb-6 font-medium">Find PMF and build the engine to scale it.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Messaging and positioning that converts</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Channel selection and acquisition playbook</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Sales process design from first touch to close</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;The best GTM motion is the one that finds the fastest path from unknown to trusted.&rdquo;</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How I Work */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">How I Work</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Flexible Engagements. Measurable Outcomes.</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Founder Coaching",
                                sub: "Weekly 1:1 with the founder or growth lead",
                                items: ["Focused on highest-leverage decisions each week", "Accountability that keeps execution on track"],
                                icon: Users
                            },
                            {
                                title: "Team Workshops",
                                sub: "Half-day to multi-day growth workshops",
                                items: ["Customized to your stage, team, and challenge", "Every session ends with a specific action plan"],
                                icon: TrendingUp
                            },
                            {
                                title: "Growth Projects",
                                sub: "Hands-on build of your growth system",
                                items: ["We build and run the system alongside your team", "Clear handover once the system is proven"],
                                icon: Briefcase
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-slate-200 rounded-xl flex items-center justify-center mb-6 text-slate-700">
                                    <item.icon size={28} />
                                </div>
                                <h4 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h4>
                                <p className="text-sm font-semibold text-[hsl(var(--orange-action))] mb-4">{item.sub}</p>
                                <div className="space-y-2">
                                    {item.items.map((subItem, j) => (
                                        <p key={j} className="text-slate-600 text-sm">{subItem}</p>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet Ajay CTA */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.65)] backdrop-blur-sm">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.2fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--orange-action))]">
                                    Meet Happy Ajay
                                </p>
                                <h2 className="text-2xl font-display font-bold md:text-3xl">
                                    Want the full story behind Ajay&apos;s background, philosophy, and approach to building growth machines?
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300">
                                    Visit Ajay&apos;s profile page to learn more about his background and the thinking behind his work.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--orange-action))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--orange-action))/90] md:w-auto"
                                >
                                    <Link href="/Happy-Ajay" className="inline-flex items-center justify-center gap-2">
                                        View Ajay&apos;s Profile
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Is This For You? */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200 shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--orange-action))] rounded-bl-full opacity-10"></div>

                        <h2 className="text-3xl font-display font-bold mb-8 text-center">Is This For You?</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h4 className="font-bold text-green-600 mb-4 flex items-center gap-2">
                                    <CheckCircle2 size={20} /> This Is For You If...
                                </h4>
                                <ul className="space-y-3">
                                    {[
                                        "You're a founder or growth lead at a scaling business",
                                        "Revenue is inconsistent or dependent on your personal effort",
                                        "You know what to do but can't get traction on execution",
                                        "You want a system, not just advice"
                                    ].map((item, i) => (
                                        <li key={i} className="text-slate-700 text-sm flex gap-2">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold text-red-500 mb-4 flex items-center gap-2">
                                    <TrendingUp size={20} className="rotate-180" /> This Is NOT For You If...
                                </h4>
                                <p className="text-slate-700 italic">
                                    This is not for businesses looking for a quick-fix campaign or a deck full of ideas with no one to execute them.
                                </p>
                            </div>
                        </div>

                        <div className="text-center pt-8 border-t border-slate-200">
                            <h3 className="text-2xl font-bold mb-2">If Systems Drive Growth, Revenue Follows.</h3>
                            <p className="text-muted-foreground mb-8">
                                Whether you need a growth system, a revenue strategy, or a GTM motion that compounds — let&apos;s talk.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    asChild
                                    className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white h-12 px-8 rounded-full shadow-lg"
                                >
                                    <Link href="/Happy-Ajay">View Ajay&apos;s Profile</Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    asChild
                                    className="h-12 px-8 rounded-full"
                                >
                                    <Link href="/ajay-offerings">Explore All Offerings</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
