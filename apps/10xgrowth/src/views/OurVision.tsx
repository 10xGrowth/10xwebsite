'use client';

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ChevronLeft, ChevronRight, MessageSquare, Lightbulb, TrendingUp, Users, Target, Rocket, GraduationCap, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@platform/ui/components/button";
import { Footer } from "@/components/Footer";

const slides = [
    {
        title: "Capabilities for Growth",
        subtitle: "Empowering your organization to reach new heights.",
        professor: "Professor David Wittenberg",
        role: "Chief Innovation Officer, 10x Growth",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
        icon: <Rocket className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Game-changing innovation doesn’t happen by accident. Smart companies practice Design Thinking to produce consistent, profitable inventions."
    },
    {
        title: "Three Focus Areas, Three Delivery Modes",
        subtitle: "Strengthen your organization in three crucial areas.",
        areas: ["Innovation", "Strategy", "Leadership"],
        modes: ["Coaching", "Training", "Projects"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000",
        icon: <Target className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Choose from three ways to profit: Coaching, Training, or Projects. Leverage our expertise to drive sustainable competitive advantage."
    },
    {
        title: "Focus on Innovation",
        subtitle: "Create original solutions to increase revenues and cut costs.",
        points: [
            "Move ahead of the competition",
            "Deploy the right policies, programs, and resources for success",
            "Master the five-step Design Thinking process"
        ],
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
        icon: <Lightbulb className="w-12 h-12 text-[hsl(var(--yellow-highlight))]" />,
        content: "Design Thinking is a proven, human-centered, fact-based process that makes you the first mover."
    },
    {
        title: "Focus on Strategy",
        subtitle: "Develop robust plans to win in the marketplace.",
        points: [
            "Anticipate and cope with changes in the environment",
            "Base strategies on facts and figures",
            "Define where you want to go and the best way to get there"
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000",
        icon: <TrendingUp className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "A thorough strategic planning process gets you ready for both continuity and change in a chaotic world."
    },
    {
        title: "Focus on Leadership",
        subtitle: "Take your organization or team to new heights.",
        points: [
            "Obtain peak performance from your followers",
            "Develop strong leaders at every level",
            "Master traits, skills, and best practices of great leaders"
        ],
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=2000",
        icon: <Users className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "Great leadership isn't magic and it's not rocket science. You and your managers can master it faster than you expect."
    },
    {
        title: "Delivery through Coaching",
        subtitle: "Take charge of your growth and development.",
        points: [
            "Master new techniques to improve effectiveness",
            "Work alone or with a team",
            "Leverage your gifts and reduce friction"
        ],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000",
        icon: <MessageSquare className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Executive coaching leverages your gifts. You set the goals, your coach points out ways to get past obstacles."
    },
    {
        title: "Delivery through Training",
        subtitle: "Equip your team with high-value skills.",
        points: [
            "Dynamic, memorable workshops and courses",
            "Leading-edge materials and methods",
            "Direct application of material after workshops"
        ],
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000",
        icon: <GraduationCap className="w-12 h-12 text-[hsl(var(--blue-tech))]" />,
        content: "Training is effective when learners can apply the material. We use methods that take your team to the next level."
    },
    {
        title: "Delivery through Projects",
        subtitle: "Launch results-driven initiatives.",
        points: [
            "Work according to global best practices",
            "Project design, management, and leadership",
            "Outsource to us or get expert 'hand-holding'"
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000",
        icon: <Briefcase className="w-12 h-12 text-[hsl(var(--green-growth))]" />,
        content: "Give your team exactly what they need: expertise in project execution while you focus on regular activities."
    },
    {
        title: "How Can We Serve You?",
        subtitle: "Let's start your journey to 10x growth today.",
        professor: "Professor David Wittenberg",
        email: "david@10xGrowth.com",
        phone: "+91 70452 45483",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000",
        icon: <Target className="w-12 h-12 text-[hsl(var(--orange-action))]" />,
        content: "Reach out to discuss how we can strengthen your organization's innovation, strategy, and leadership."
    }
];

export default function OurVision() {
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
            }, 4000); // Progress every 4 seconds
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
                                            {slides[currentSlide].points.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-foreground/80">
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[hsl(var(--orange-action))] flex-shrink-0" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {slides[currentSlide].areas && (
                                        <div className="grid grid-cols-3 gap-4 mb-8">
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--blue-tech))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 1</p>
                                                <p className="font-bold text-[hsl(var(--blue-tech))]">Innovation</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--green-growth))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 2</p>
                                                <p className="font-bold text-[hsl(var(--green-growth))]">Strategy</p>
                                            </div>
                                            <div className="text-center p-3 rounded-xl bg-[hsl(var(--orange-action))]/10">
                                                <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Area 3</p>
                                                <p className="font-bold text-[hsl(var(--orange-action))]">Leadership</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6 md:mt-8 pb-12 md:pb-0">
                                        <p className="text-sm italic text-muted-foreground border-l-4 border-[hsl(var(--blue-tech))] pl-4">
                                            {slides[currentSlide].content}
                                        </p>

                                        {slides[currentSlide].professor && (
                                            <div className="mt-6 pt-6 border-t border-border">
                                                <p className="font-bold text-foreground">{slides[currentSlide].professor}</p>
                                                <p className="text-sm text-muted-foreground">{slides[currentSlide].role}</p>
                                                {slides[currentSlide].email && (
                                                    <div className="mt-2 space-y-1">
                                                        <p className="text-sm font-medium text-[hsl(var(--blue-tech))]">{slides[currentSlide].email}</p>
                                                        <p className="text-sm font-medium text-[hsl(var(--blue-tech))]">{slides[currentSlide].phone}</p>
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

                    {/* Navigation Controls - Moved Outside for Desktop Clearance */}
                    <div className="absolute bottom-8 right-10 md:inset-y-0 md:-left-20 md:-right-20 flex items-center justify-end md:justify-between gap-3 md:px-0 pointer-events-none z-30">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={(e) => {
                                e.stopPropagation();
                                prevSlide();
                            }}
                            className="rounded-full w-10 h-10 md:w-14 md:h-14 bg-white/80 hover:bg-white backdrop-blur-md border-border hover:border-primary shadow-xl hover:shadow-primary/20 pointer-events-auto transition-all duration-300"
                        >
                            <ChevronLeft className="w-5 h-5 md:w-8 md:h-8 text-foreground" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={(e) => {
                                e.stopPropagation();
                                nextSlide();
                            }}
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
                                    David&apos;s Introduction
                                </p>
                                <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                                    Meet Prof. David Wittenberg and watch his introduction videos.
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                                    Visit David&apos;s profile page for his background, introduction, and a curated set of videos covering innovation, leadership, strategy, and higher education.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--blue-tech))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--blue-tech))/90] md:w-auto"
                                >
                                    <Link href="/David-Innovation-Strategy-Leadership" className="inline-flex items-center justify-center gap-2">
                                        Explore Innovation, Strategy & Leadership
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
