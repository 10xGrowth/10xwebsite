'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import {
    Database,
    MessageCircle,
    Users,
    Wrench,
    ArrowRight,
    CheckCircle2,
    TrendingUp,
    Settings,
    Briefcase,
    Zap
} from "lucide-react";
import karanImage from "@/assets/karan.jpeg";

export default function ZohoWhatsappFramework() {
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
                        backgroundImage: "url('https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2070&auto=format&fit=crop')",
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
                            Automate the <br />
                            <span className="text-[hsl(var(--blue-tech))]">Chaos.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-light">
                            I help businesses replace fragmented tools and manual work with Zoho and WhatsApp systems that run themselves.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center text-sm md:text-base font-semibold text-[hsl(var(--blue-tech))]">
                            <span className="flex items-center gap-2"><Zap size={20} /> Zoho & WhatsApp Expert at 10xGrowth</span>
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
                            <h2 className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-3">The Challenge</h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">Why Growing Businesses Drown in Operational Chaos</h3>
                            <p className="text-lg text-muted-foreground mb-6">
                                Most scaling businesses don&apos;t lose deals because of the product. They lose because of the gaps between their tools:
                            </p>

                            <ul className="space-y-4 mb-8">
                                {[
                                    "CRM isn't used — leads and follow-ups tracked in WhatsApp groups and spreadsheets",
                                    "Sales, ops, and finance each run on different tools with no integration",
                                    "WhatsApp is reactive — no automation, no campaigns, no tracking",
                                    "Customer data is scattered — no single view of the customer lifecycle"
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
                                    &ldquo;The cost isn&apos;t just inefficiency. It&apos;s revenue that slips through gaps no one can see.&rdquo;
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
                            <div className="absolute inset-0 bg-[hsl(var(--blue-tech))] rounded-3xl rotate-3 opacity-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                                alt="Business Operations"
                                className="relative rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* The Shift */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[hsl(var(--blue-tech))] opacity-5 skew-x-12"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-3">The Shift</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">One Platform. Full Visibility. Zero Manual Work.</h3>
                        <p className="text-xl text-gray-300">
                            Zoho One and WhatsApp Business API give you the infrastructure to run a modern, automated business — without enterprise budgets.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Zoho CRM",
                                desc: "A CRM your team actually uses — with pipelines, automation, and dashboards built for how your business works.",
                                icon: Database
                            },
                            {
                                title: "Zoho One Suite",
                                desc: "Your entire business — sales, finance, support, marketing, projects — on one connected platform with no data silos.",
                                icon: Wrench
                            },
                            {
                                title: "WhatsApp Automation",
                                desc: "Turn WhatsApp into a revenue channel with sequences, broadcasts, bots, and transactional flows that run 24/7.",
                                icon: MessageCircle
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
                                <div className="w-16 h-16 bg-[hsl(var(--blue-tech))] rounded-2xl flex items-center justify-center mb-6 text-white text-3xl shadow-lg shadow-blue-500/20">
                                    <item.icon size={32} />
                                </div>
                                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                                <p className="text-gray-300 text-lg leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Karan */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative order-2 lg:order-1 max-w-sm mx-auto"
                        >
                            <div className="absolute -inset-4 bg-[hsl(var(--blue-tech))] rounded-full opacity-5 blur-3xl"></div>
                            <div className="relative rounded-2xl shadow-2xl overflow-hidden aspect-[4/5] mb-6">
                                <Image
                                    src={karanImage}
                                    alt="Karan Grover"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 text-center relative z-10">
                                <p className="font-display font-bold text-2xl text-slate-900">Karan Grover</p>
                                <p className="text-[hsl(var(--blue-tech))] font-medium">Zoho & WhatsApp Expert at 10xGrowth</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 lg:order-2"
                        >
                            <h2 className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-3">Why Karan</h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">No Generic Templates. <br />Built for Your Business.</h3>

                            <div className="space-y-6">
                                {[
                                    "Deep hands-on experience across the full Zoho ecosystem",
                                    "WhatsApp Business API specialist — from setup to advanced automation",
                                    "Designs systems the team can own and extend without depending on a consultant",
                                    "Experience migrating businesses off spreadsheets, legacy CRMs, and WhatsApp groups",
                                    "Zoho One implementations across sales, ops, finance, and customer success"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <CheckCircle2 className="text-[hsl(var(--blue-tech))] shrink-0 mt-1" size={24} />
                                        <p className="text-lg text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 p-6 bg-slate-50 rounded-xl border border-slate-200">
                                <p className="text-2xl font-display font-bold text-slate-900 text-center">
                                    &ldquo;I don&apos;t install software. I build the operating system your business needs to scale.&rdquo;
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
                        <h2 className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-3">Core Offerings</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Three Ways I Help Businesses Automate and Scale</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-2 bg-[hsl(var(--blue-tech))]"></div>
                            <div className="p-8">
                                <div className="text-6xl font-display font-bold text-slate-100 mb-4 group-hover:text-[hsl(var(--blue-tech))/10] transition-colors">01</div>
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">Zoho CRM & One Suite</h4>
                                <p className="text-slate-600 mb-6 font-medium">Your entire business on one connected platform.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> Custom pipeline and module design</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> Full Zoho One ecosystem integration</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--blue-tech))]" /> Automation, scoring, and real-time dashboards</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;When all your tools talk to each other, you stop losing revenue in the gaps between them.&rdquo;</p>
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
                            <div className="h-2 bg-[hsl(var(--orange-action))]"></div>
                            <div className="p-8">
                                <div className="text-6xl font-display font-bold text-slate-100 mb-4 group-hover:text-[hsl(var(--orange-action))/10] transition-colors">02</div>
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">WhatsApp Business Automation</h4>
                                <p className="text-slate-600 mb-6 font-medium">From reactive chat to proactive revenue channel.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> WhatsApp Business API setup and integration</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> Drip sequences, broadcasts, and lead nurture</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--orange-action))]" /> Support bots and transactional notifications</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;WhatsApp has 3x the open rate of email. The businesses that automate it first will win.&rdquo;</p>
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
                                <h4 className="text-2xl font-bold mb-4 text-slate-900">Customer Engagement Systems</h4>
                                <p className="text-slate-600 mb-6 font-medium">The full lifecycle — from lead to loyal customer.</p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Omnichannel lifecycle automation</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Retention and re-engagement playbooks</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 size={16} className="text-[hsl(var(--green-growth))]" /> Customer health scoring and alerts</li>
                                </ul>
                                <div className="pt-6 border-t border-slate-100">
                                    <p className="italic text-slate-800 font-medium">&ldquo;Acquisition gets the customer. Engagement is what makes them stay and spend more.&rdquo;</p>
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
                        <h2 className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-3">How I Work</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">From Discovery to a System Your Team Owns.</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Setup & Implementation",
                                sub: "Full end-to-end deployment",
                                items: ["Discovery → design → build → test → launch", "Data migration and team handover with documentation"],
                                icon: Settings
                            },
                            {
                                title: "Training",
                                sub: "Role-specific, practical sessions",
                                items: ["Focused on daily workflows, not feature tours", "Recorded sessions and SOPs for future onboarding"],
                                icon: Users
                            },
                            {
                                title: "Ongoing Support",
                                sub: "A Zoho expert in your corner as you scale",
                                items: ["Monthly retainer for continuous optimization", "Priority access for fixes, automations, and integrations"],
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
                                <p className="text-sm font-semibold text-[hsl(var(--blue-tech))] mb-4">{item.sub}</p>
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

            {/* Meet Karan CTA */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.65)] backdrop-blur-sm">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.2fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--blue-tech))]">
                                    Meet Karan Grover
                                </p>
                                <h2 className="text-2xl font-display font-bold md:text-3xl">
                                    Want the full picture of Karan&apos;s background, expertise, and approach to Zoho and WhatsApp implementation?
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300">
                                    Visit Karan&apos;s profile page to learn more about his background and the thinking behind his implementations.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--blue-tech))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--blue-tech))/90] md:w-auto"
                                >
                                    <Link href="/Karan-Grover" className="inline-flex items-center justify-center gap-2">
                                        View Karan&apos;s Profile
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
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--blue-tech))] rounded-bl-full opacity-10"></div>

                        <h2 className="text-3xl font-display font-bold mb-8 text-center">Is This For You?</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h4 className="font-bold text-green-600 mb-4 flex items-center gap-2">
                                    <CheckCircle2 size={20} /> This Is For You If...
                                </h4>
                                <ul className="space-y-3">
                                    {[
                                        "You're running sales or ops on WhatsApp groups and spreadsheets",
                                        "You have a CRM that the team doesn't use",
                                        "You want to automate repetitive customer communication",
                                        "You're ready to invest in systems that scale with you"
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
                                    This is not for businesses looking for a quick tool install without commitment to actually using and maintaining the system.
                                </p>
                            </div>
                        </div>

                        <div className="text-center pt-8 border-t border-slate-200">
                            <h3 className="text-2xl font-bold mb-2">If Your Tools Work Together, Your Team Can Focus on Growth.</h3>
                            <p className="text-muted-foreground mb-8">
                                Whether you need Zoho CRM, the full Zoho One suite, WhatsApp automation, or all three — let&apos;s map out what your business actually needs.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    asChild
                                    className="bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))/90] text-white h-12 px-8 rounded-full shadow-lg"
                                >
                                    <Link href="/Karan-Grover">View Karan&apos;s Profile</Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    asChild
                                    className="h-12 px-8 rounded-full"
                                >
                                    <Link href="/karan-offerings">Explore All Offerings</Link>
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
