'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { ArrowRight, TrendingUp, DollarSign, Rocket, Settings } from "lucide-react";
import ceoImage from "@/assets/ceo.png";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const services = [
    {
        title: "Growth Systems",
        icon: Settings,
        description: "Building scalable, repeatable growth engines that compound over time — not one-off campaigns that stop working the moment you pause."
    },
    {
        title: "Revenue Strategy",
        icon: DollarSign,
        description: "Identifying the highest-leverage revenue levers in your business and building the playbook to activate them consistently."
    },
    {
        title: "Go-to-Market",
        icon: Rocket,
        description: "Designing and executing GTM strategies that find product-market fit faster and convert it into predictable pipeline."
    },
    {
        title: "Execution Frameworks",
        icon: TrendingUp,
        description: "Translating strategy into week-by-week execution with the right rhythms, metrics, and accountability to keep growth compounding."
    }
];

export default function HappyAjay() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--green-growth))/20]">
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative pt-32 pb-20 overflow-hidden"
            >
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
                    <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-[hsl(var(--green-growth))/10] rounded-full blur-[100px]" />
                    <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] bg-[hsl(var(--orange-action))/10] rounded-full blur-[100px]" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="md:w-1/3 flex-shrink-0"
                        >
                            <div className="relative w-64 h-64 md:w-full md:h-auto md:aspect-square mx-auto rounded-full md:rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src={ceoImage}
                                    alt="Happy Ajay"
                                    fill
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="md:w-2/3"
                        >
                            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-slate-900">
                                <span className="text-[hsl(var(--orange-action))]">Happy Ajay</span>
                            </h1>
                            <p className="text-xl text-[hsl(var(--green-growth))] font-bold uppercase tracking-wider mb-8">
                                Growth Accelerator
                            </p>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Happy Ajay is the founder of 10xGrowth and a hands-on growth accelerator for ambitious founders, startups, and growth-stage companies. He specializes in building the systems, strategies, and execution muscle that turn good businesses into compounding growth machines.
                                </p>
                                <p>
                                    Over the past decade, Ajay has worked with founders across industries — from D2C brands and SaaS companies to professional services firms — helping them break through revenue plateaus, design their first scalable GTM motion, and install the operating systems that let growth run on its own momentum rather than heroic effort.
                                </p>
                                <p>
                                    His approach sits at the intersection of strategy and ruthless execution: every engagement starts with diagnosing the real constraint holding growth back, then builds the minimal but complete system to remove it. The goal is never another deck — it&apos;s always a new number on the scoreboard.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Areas of Expertise */}
            <section className="py-20 bg-slate-50 relative z-10 w-full overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(var(--green-growth))] opacity-[0.03] skew-x-[-12deg]" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                            Areas of <span className="text-[hsl(var(--orange-action))]">Expertise</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--green-growth))] mx-auto rounded-full" />
                    </div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-2xl hover:border-[hsl(var(--orange-action))/30] transition-all duration-300"
                            >
                                <div className="h-2 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--green-growth))]" />
                                <div className="p-8 flex-grow">
                                    <div className="w-14 h-14 bg-[hsl(var(--orange-action))/10] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[hsl(var(--orange-action))/20] transition-colors">
                                        <service.icon className="text-[hsl(var(--orange-action))]" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-2 group-hover:text-[hsl(var(--orange-action))] transition-colors">
                                        {service.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-[hsl(var(--orange-action))] group-hover:w-24 transition-all duration-500 mb-4" />
                                    <p className="text-base text-muted-foreground leading-relaxed">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative z-10 px-4 pb-28 pt-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl">
                    <div className="overflow-hidden rounded-[2rem] border border-[hsl(var(--green-growth))/12] bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.35)]">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.35fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--green-growth))]">
                                    Ajay&apos;s Focus Areas
                                </p>
                                <h2 className="text-2xl font-display font-bold text-slate-900 md:text-3xl">
                                    Explore how Ajay builds growth systems, revenue strategy, and execution frameworks for ambitious businesses.
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                                    Go deeper into Ajay&apos;s perspective on what it actually takes to build a growth machine — and how he helps companies install one.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--orange-action))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--orange-action))/90] md:w-auto"
                                >
                                    <Link href="/Happy-Ajay-Growth-Systems" className="inline-flex items-center justify-center gap-2">
                                        Explore Growth Systems
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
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
