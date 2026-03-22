'use client';

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ChevronLeft, ChevronRight, Database, MessageCircle, Users, Wrench, Settings, GraduationCap, Briefcase, Target, ArrowRight } from "lucide-react";
import { Button } from "@platform/ui/components/button";
import { Footer } from "@/components/Footer";

const slides = [
    {
        title: "Zoho & WhatsApp: Your Business Operating System",
        subtitle: "One connected platform. Zero data silos. Full visibility.",
        person: "Karan Grover",
        role: "Zoho & WhatsApp Expert, 10xGrowth",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2000&auto=format&fit=crop",
        icon: <Settings className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Most businesses are running on 10+ disconnected tools. Zoho One and WhatsApp Business API give you one system where sales, ops, and customer engagement all live together."
    },
    {
        title: "Three Focus Areas, Three Delivery Modes",
        subtitle: "Implement the right tools in the right way for your stage.",
        areas: ["Zoho CRM", "Zoho One", "WhatsApp Automation"],
        modes: ["Setup", "Training", "Support"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000",
        icon: <Target className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Whether you need a full implementation, team training, or ongoing optimization — we work in the format that fits your business."
    },
    {
        title: "Zoho CRM",
        subtitle: "A CRM your sales team will actually use.",
        points: [
            "Custom pipeline design mapped to your real sales process",
            "Lead scoring, automation, and follow-up sequences",
            "Real-time dashboards so nothing falls through the cracks"
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000",
        icon: <Database className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "A CRM is only valuable if the team uses it. We build setups that reduce friction, not add it — so adoption is high from day one."
    },
    {
        title: "Zoho One Suite",
        subtitle: "Your entire business on one connected platform.",
        points: [
            "Zoho Books, Campaigns, Desk, Projects, Analytics — all integrated",
            "Single source of truth for customer data across every team",
            "Custom workflows that automate the manual work slowing you down"
        ],
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
        icon: <Wrench className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "When all your tools talk to each other, you stop losing revenue in the gaps between them."
    },
    {
        title: "WhatsApp Business Automation",
        subtitle: "Turn WhatsApp from a chat tool into a revenue channel.",
        points: [
            "WhatsApp Business API setup via official providers",
            "Drip sequences, broadcast campaigns, and lead nurture flows",
            "Support bots, transactional notifications, and re-engagement campaigns"
        ],
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=2000",
        icon: <MessageCircle className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "WhatsApp has 3x the open rate of email. Building automation on it is one of the highest-ROI moves available to most businesses today."
    },
    {
        title: "Delivery through Setup & Implementation",
        subtitle: "Full end-to-end Zoho and WhatsApp deployment.",
        points: [
            "Discovery → design → build → test → launch",
            "Migrating data from your existing tools",
            "Handover with documentation your team can own"
        ],
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000",
        icon: <Settings className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Most implementations fail because they try to replicate the old process in a new tool. We design for how the business should work."
    },
    {
        title: "Delivery through Training",
        subtitle: "Get your team confident and self-sufficient on Zoho.",
        points: [
            "Role-specific training for sales, ops, support, and marketing",
            "Practical sessions focused on daily workflows, not feature tours",
            "Recorded sessions and SOPs for onboarding future team members"
        ],
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000",
        icon: <GraduationCap className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "The goal is a team that can maintain and grow the system themselves — not one that needs to call us for every small change."
    },
    {
        title: "Delivery through Ongoing Support",
        subtitle: "A Zoho expert in your corner as you scale.",
        points: [
            "Monthly retainer for continuous optimization",
            "Priority access for fixes, new automations, and integrations",
            "Quarterly reviews to ensure the system grows with your business"
        ],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000",
        icon: <Briefcase className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "As your business evolves, your systems need to evolve too. Ongoing support keeps everything aligned with where you're going."
    },
    {
        title: "Ready to Automate Your Business?",
        subtitle: "Start with a free conversation about where your biggest operational bottleneck is.",
        person: "Karan Grover",
        email: "karan@10xGrowth.com",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000",
        icon: <Users className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Whether it's CRM, automation, WhatsApp, or all three — reach out and let's map out what your business actually needs."
    }
];

export default function KaranOfferings() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, []);

    const prevSlide = useCallback(() => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (!isPaused) {
            interval = setInterval(() => {
                nextSlide();
            }, 4000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isPaused, nextSlide]);

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.9
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.9
        })
    };

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            <main className="pt-24 pb-12 px-4 container mx-auto">
                <div className="max-w-5xl mx-auto relative">
                    <div
                        className="relative min-h-[500px] overflow-hidden rounded-3xl shadow-2xl glass-panel"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={currentSlide}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 }
                                }}
                                className="absolute inset-0 w-full h-full flex flex-col md:flex-row overflow-hidden"
                            >
                                <div className="w-full md:w-[45%] h-48 md:h-full relative overflow-hidden">
                                    <img
                                        src={slides[currentSlide].image}
                                        alt={slides[currentSlide].title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/20" />
                                </div>

                                <div className="w-full md:w-[55%] p-6 md:p-12 flex flex-col justify-center bg-white">
                                    <div className="mb-6">
                                        {slides[currentSlide].icon}
                                    </div>

                                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground leading-tight">
                                        {slides[currentSlide].title}
                                    </h2>

                                    <p className="text-xl text-muted-foreground mb-8 font-medium">
                                        {slides[currentSlide].subtitle}
                                    </p>

                                    {slides[currentSlide].points && (
                                        <ul className="space-y-3 mb-8">
                                            {slides[currentSlide].points!.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-foreground/80">
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[hsl(var(--blue-tech))] flex-shrink-0" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {slides[currentSlide].areas && (
                                        <div className="grid grid-cols-3 gap-4 mb-8">
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--blue-tech))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 1</p>
                                                <p className="font-bold text-[hsl(var(--blue-tech))] text-sm">Zoho CRM</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--orange-action))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 2</p>
                                                <p className="font-bold text-[hsl(var(--orange-action))] text-sm">Zoho One</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--green-growth))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 3</p>
                                                <p className="font-bold text-[hsl(var(--green-growth))] text-sm">WhatsApp</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6 md:mt-8 pb-12 md:pb-0">
                                        <p className="text-sm italic text-muted-foreground border-l-4 border-[hsl(var(--blue-tech))] pl-4">
                                            {slides[currentSlide].content}
                                        </p>

                                        {slides[currentSlide].person && (
                                            <div className="mt-6 pt-6 border-t border-border">
                                                <p className="font-bold text-foreground">{slides[currentSlide].person}</p>
                                                <p className="text-sm text-muted-foreground">{slides[currentSlide].role}</p>
                                                {slides[currentSlide].email && (
                                                    <div className="mt-2 space-y-1">
                                                        <p className="text-sm font-medium text-[hsl(var(--blue-tech))]">{slides[currentSlide].email}</p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Progress Indicator */}
                        <div className="absolute bottom-8 left-8 z-10 hidden md:flex gap-1.5">
                            {slides.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? "w-8 bg-[hsl(var(--blue-tech))]" : "w-1.5 bg-muted-foreground/30"}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Navigation Controls */}
                    <div className="absolute bottom-8 right-10 md:inset-y-0 md:-left-20 md:-right-20 flex items-center justify-end md:justify-between gap-3 md:px-0 pointer-events-none z-30">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                            className="rounded-full w-10 h-10 md:w-14 md:h-14 bg-white/80 hover:bg-white backdrop-blur-md border-border hover:border-primary shadow-xl hover:shadow-primary/20 pointer-events-auto transition-all duration-300"
                        >
                            <ChevronLeft className="w-5 h-5 md:w-8 md:h-8 text-foreground" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                            className="rounded-full w-10 h-10 md:w-14 md:h-14 bg-white/80 hover:bg-white backdrop-blur-md border-border hover:border-primary shadow-xl hover:shadow-primary/20 pointer-events-auto transition-all duration-300"
                        >
                            <ChevronRight className="w-5 h-5 md:w-8 md:h-8 text-foreground" />
                        </Button>
                    </div>
                </div>

                <section className="max-w-5xl mx-auto mt-12 pb-28">
                    <div className="overflow-hidden rounded-[2rem] border border-[hsl(var(--blue-tech))/12] bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.35)]">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.25fr_0.95fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--blue-tech))]">
                                    Meet Karan Grover
                                </p>
                                <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                                    Learn more about Karan&apos;s background and approach to Zoho and WhatsApp implementation.
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                                    Visit Karan&apos;s profile page for his background, the philosophy behind his implementations, and the full range of services he delivers.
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
                </section>
            </main>
            <Footer />
        </div>
    );
}
