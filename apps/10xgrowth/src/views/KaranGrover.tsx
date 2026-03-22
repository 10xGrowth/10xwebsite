'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { ArrowRight, Database, MessageCircle, Users, Wrench } from "lucide-react";
import karanImage from "@/assets/karan.jpeg";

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
        title: "Zoho CRM",
        icon: Database,
        description: "Full Zoho CRM implementation — from pipeline design and custom modules to automation, scoring, and real-time dashboards that keep your sales team focused on closing."
    },
    {
        title: "Zoho One Suite",
        icon: Wrench,
        description: "End-to-end deployment of the Zoho One ecosystem: Books, Campaigns, Desk, Projects, Analytics, and more — unified so your entire business runs on one connected platform."
    },
    {
        title: "WhatsApp Business Automation",
        icon: MessageCircle,
        description: "WhatsApp Business API setup and automation workflows — from lead nurturing sequences and broadcast campaigns to support bots and transactional notifications, similar to what WATI.com powers."
    },
    {
        title: "Customer Engagement",
        icon: Users,
        description: "Building the end-to-end customer engagement layer: omnichannel flows, lifecycle automation, and retention playbooks that keep customers active and spending."
    }
];

export default function KaranGrover() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--blue-tech))/20]">
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative pt-32 pb-20 overflow-hidden"
            >
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
                    <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-[hsl(var(--blue-tech))/10] rounded-full blur-[100px]" />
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
                                    src={karanImage}
                                    alt="Karan Grover"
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
                                <span className="text-[hsl(var(--blue-tech))]">Karan Grover</span>
                            </h1>
                            <p className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-8">
                                Zoho & WhatsApp Automation Expert
                            </p>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Karan Grover is 10xGrowth&apos;s in-house Zoho and WhatsApp Business specialist. He provides end-to-end implementation across the full Zoho ecosystem — from Zoho CRM and Zoho One to Books, Campaigns, Desk, and Analytics — helping businesses replace fragmented tools with one unified operating system.
                                </p>
                                <p>
                                    On the WhatsApp side, Karan builds automation infrastructure that rivals what enterprise platforms like WATI power: broadcast campaigns, drip sequences, lead qualification bots, support automation, and transactional notification flows — all through the official WhatsApp Business API. His work helps businesses turn WhatsApp from a chat tool into a full revenue and retention channel.
                                </p>
                                <p>
                                    Karan works closely with founders, ops leads, and sales heads to understand how their business actually runs, then designs and implements systems that fit — not generic templates that need constant workarounds. His goal is always a setup that the team can own and grow without depending on an external consultant for every change.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Areas of Expertise */}
            <section className="py-20 bg-slate-50 relative z-10 w-full overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(var(--blue-tech))] opacity-[0.03] skew-x-[-12deg]" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                            Areas of <span className="text-[hsl(var(--orange-action))]">Expertise</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--blue-tech))] mx-auto rounded-full" />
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
                                className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-2xl hover:border-[hsl(var(--blue-tech))/30] transition-all duration-300"
                            >
                                <div className="h-2 bg-gradient-to-r from-[hsl(var(--blue-tech))] to-[hsl(var(--orange-action))]" />
                                <div className="p-8 flex-grow">
                                    <div className="w-14 h-14 bg-[hsl(var(--blue-tech))/10] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[hsl(var(--blue-tech))/20] transition-colors">
                                        <service.icon className="text-[hsl(var(--blue-tech))]" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-2 group-hover:text-[hsl(var(--blue-tech))] transition-colors">
                                        {service.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-[hsl(var(--blue-tech))] group-hover:w-24 transition-all duration-500 mb-4" />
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
                    <div className="overflow-hidden rounded-[2rem] border border-[hsl(var(--blue-tech))/12] bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.35)]">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.35fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--blue-tech))]">
                                    Karan&apos;s Focus Areas
                                </p>
                                <h2 className="text-2xl font-display font-bold text-slate-900 md:text-3xl">
                                    Explore how Karan implements Zoho, automates WhatsApp, and builds the operational backbone your business needs to scale.
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                                    Go deeper into Karan&apos;s approach to CRM, automation, and customer engagement — and how he helps companies stop running on spreadsheets and WhatsApp groups.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--blue-tech))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--blue-tech))/90] md:w-auto"
                                >
                                    <Link href="/Karan-Zoho-Whatsapp" className="inline-flex items-center justify-center gap-2">
                                        Explore Zoho & WhatsApp Services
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
