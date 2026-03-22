'use client';

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ChevronLeft, ChevronRight, Settings, DollarSign, Rocket, TrendingUp, Users, MessageSquare, GraduationCap, Briefcase, Target, ArrowRight } from "lucide-react";
import { Button } from "@platform/ui/components/button";
import { Footer } from "@/components/Footer";

const slides = [
    {
        title: "Growth Systems for Ambitious Businesses",
        subtitle: "Building the engine that makes growth predictable.",
        person: "Happy Ajay",
        role: "Growth Accelerator, 10xGrowth",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
        icon: <Rocket className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Sustainable growth doesn't come from hustle — it comes from systems. The right growth machine compounds on itself, week after week."
    },
    {
        title: "Three Focus Areas, Three Delivery Modes",
        subtitle: "Strengthen your growth in three crucial dimensions.",
        areas: ["Growth Systems", "Revenue Strategy", "Go-to-Market"],
        modes: ["Coaching", "Training", "Projects"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000",
        icon: <Target className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Whether you need 1:1 coaching, a team workshop, or a hands-on build — we work in the format that moves fastest for your stage."
    },
    {
        title: "Growth Systems",
        subtitle: "Replace ad hoc effort with a repeatable growth engine.",
        points: [
            "Diagnose the real constraint limiting your growth",
            "Build the minimal but complete system to remove it",
            "Install metrics and rhythms so growth runs without heroics"
        ],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000",
        icon: <Settings className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "A growth system is a set of connected processes that produce a predictable output — leads, revenue, retention — every single month."
    },
    {
        title: "Revenue Strategy",
        subtitle: "Find the highest-leverage revenue levers in your business.",
        points: [
            "Identify under-monetized segments and channels",
            "Design pricing and packaging that converts better",
            "Build a retention and expansion playbook"
        ],
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=2000",
        icon: <DollarSign className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "Most businesses have more revenue potential than they realize — it's just locked behind the wrong packaging, pricing, or follow-up."
    },
    {
        title: "Go-to-Market",
        subtitle: "Find product-market fit and turn it into pipeline.",
        points: [
            "Define the ICP and the message that resonates",
            "Build the acquisition channels that compound",
            "Design the sales process that converts at each stage"
        ],
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=2000",
        icon: <TrendingUp className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "A great product with the wrong GTM motion is still a business that struggles. Getting these right is how you unlock the curve."
    },
    {
        title: "Delivery through Coaching",
        subtitle: "Direct, 1:1 work with founders and growth leads.",
        points: [
            "Weekly sessions focused on the highest-leverage decisions",
            "Accountability to keep execution on track",
            "Frameworks you can apply immediately"
        ],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000",
        icon: <MessageSquare className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "The fastest way to unblock a business is often a founder who has someone sharp holding up a mirror every week."
    },
    {
        title: "Delivery through Training",
        subtitle: "Equip your team with growth thinking and execution skills.",
        points: [
            "Half-day to multi-day workshops",
            "Customized to your current stage and challenge",
            "Practical frameworks your team applies immediately"
        ],
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000",
        icon: <GraduationCap className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Training that sticks is training that connects to real work. Every workshop ends with a specific next action, not just notes."
    },
    {
        title: "Delivery through Projects",
        subtitle: "Hands-on build of your growth system.",
        points: [
            "We build and run the system alongside your team",
            "Clear handover once the system is proven",
            "Optional retainer for ongoing optimization"
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000",
        icon: <Briefcase className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "Sometimes the fastest path is doing it together — building the thing while teaching the team how it works."
    },
    {
        title: "Ready to Build Your Growth System?",
        subtitle: "Let's start with a conversation about where you are and where you want to go.",
        person: "Happy Ajay",
        email: "ajay@10xGrowth.com",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000",
        icon: <Target className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Whether you need a system, a strategy, or just clarity on what to do next — reach out and let's figure it out."
    }
];

export default function AjayOfferings() {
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
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[hsl(var(--orange-action))] flex-shrink-0" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {slides[currentSlide].areas && (
                                        <div className="grid grid-cols-3 gap-4 mb-8">
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--orange-action))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 1</p>
                                                <p className="font-bold text-[hsl(var(--orange-action))] text-sm">Growth Systems</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--green-growth))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 2</p>
                                                <p className="font-bold text-[hsl(var(--green-growth))] text-sm">Revenue</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--blue-tech))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 3</p>
                                                <p className="font-bold text-[hsl(var(--blue-tech))] text-sm">GTM</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6 md:mt-8 pb-12 md:pb-0">
                                        <p className="text-sm italic text-muted-foreground border-l-4 border-[hsl(var(--orange-action))] pl-4">
                                            {slides[currentSlide].content}
                                        </p>

                                        {slides[currentSlide].person && (
                                            <div className="mt-6 pt-6 border-t border-border">
                                                <p className="font-bold text-foreground">{slides[currentSlide].person}</p>
                                                <p className="text-sm text-muted-foreground">{slides[currentSlide].role}</p>
                                                {slides[currentSlide].email && (
                                                    <div className="mt-2 space-y-1">
                                                        <p className="text-sm font-medium text-[hsl(var(--orange-action))]">{slides[currentSlide].email}</p>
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
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? "w-8 bg-[hsl(var(--orange-action))]" : "w-1.5 bg-muted-foreground/30"}`}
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
                    <div className="overflow-hidden rounded-[2rem] border border-[hsl(var(--orange-action))/12] bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.35)]">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.25fr_0.95fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--orange-action))]">
                                    Meet Happy Ajay
                                </p>
                                <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                                    Learn more about Ajay&apos;s background and approach to building growth systems.
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                                    Visit Ajay&apos;s profile page for his background, the philosophy behind his work, and the detailed framework he uses to build growth systems.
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
                </section>
            </main>
            <Footer />
        </div>
    );
}
