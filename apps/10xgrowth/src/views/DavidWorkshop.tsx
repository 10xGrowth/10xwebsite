'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import {
    Lightbulb,
    Users,
    ArrowRight,
    CheckCircle2,
    Brain,
    Briefcase,
    Award,
    Clock,
    DollarSign,
    Bot,
    Zap,
    Target,
    BarChart3,
    Mail,
    Phone,
} from "lucide-react";

const DavidVideo = "/David-Innovation.mp4";

const innovationFormats = [
    {
        format: "Design Thinking Project",
        why: "Create solutions to improve the bottom line",
        who: "6–20 employees led by 1–2 consultants",
        duration: "6–13 weeks",
        investment: "₹15 lakhs – ₹1.5 cr.",
        icon: Briefcase,
        accent: "orange",
    },
    {
        format: "Workshop: Design Thinking Tools & Techniques",
        why: "Familiarization with Design Thinking",
        who: "Up to 36 employees",
        duration: "½ day – 3 days",
        investment: "₹50,000 – ₹3.5 lakhs",
        icon: Brain,
        accent: "orange",
    },
    {
        format: "Workshop: Building a Culture of Innovation",
        why: "Organizational development to foster innovation",
        who: "Up to 24 leaders",
        duration: "½ day – 2 days",
        investment: "₹50,000 – ₹2.5 lakhs",
        icon: Users,
        accent: "orange",
    },
    {
        format: "Short Program",
        why: "Introduce Design Thinking",
        who: "Up to 36 employees",
        duration: "2–3 hours",
        investment: "As per capacity to pay",
        icon: Zap,
        accent: "orange",
    },
    {
        format: "Keynote",
        why: "Build excitement about Innovation",
        who: "Any number",
        duration: "Up to 1 hour",
        investment: "As per size of audience",
        icon: Award,
        accent: "orange",
    },
];

const aiFormats = [
    {
        format: "AI Opportunity Project",
        why: "Identify business opportunities for AI",
        who: "3–6 employees led by 1 consultant",
        duration: "4–8 weeks",
        investment: "₹10 – ₹20 lakhs",
        icon: Target,
        accent: "blue",
    },
    {
        format: "Workshop: Leading an AI-Enabled Organization",
        why: "Prepare to lead digital transformation",
        who: "Up to 24 leaders",
        duration: "½ day – 2 days",
        investment: "₹50,000 – ₹2.5 lakhs",
        icon: BarChart3,
        accent: "blue",
    },
    {
        format: "Workshop: Digital Readiness",
        why: "Familiarization and comfort with AI",
        who: "Up to 36 employees",
        duration: "½ day – 2 days",
        investment: "₹50,000 – ₹2.5 lakhs",
        icon: Brain,
        accent: "blue",
    },
    {
        format: "Short Program",
        why: "Introduce AI",
        who: "Up to 36 employees",
        duration: "2–3 hours",
        investment: "As per capacity to pay",
        icon: Zap,
        accent: "blue",
    },
    {
        format: "Keynote",
        why: "Build excitement about AI",
        who: "Any number",
        duration: "Up to 1 hour",
        investment: "As per size of audience",
        icon: Award,
        accent: "blue",
    },
];

function FormatCard({
    item,
    index,
    accentClass,
    checkClass,
}: {
    item: (typeof innovationFormats)[0];
    index: number;
    accentClass: string;
    checkClass: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
        >
            <div className={`h-1.5 ${accentClass}`} />
            <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-slate-200 transition-colors">
                        <item.icon size={22} className="text-slate-600" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base leading-snug">{item.format}</h4>
                </div>
                <p className="text-sm text-muted-foreground italic mb-4">{item.why}</p>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users size={14} className="shrink-0 text-slate-400" />
                        <span>{item.who}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock size={14} className="shrink-0 text-slate-400" />
                        <span>{item.duration}</span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm font-semibold ${checkClass}`}>
                        <DollarSign size={14} className="shrink-0" />
                        <span>{item.investment}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function DavidWorkshop() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[55vh] flex items-center justify-center overflow-hidden pt-20"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/92 to-slate-900/70" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="max-w-4xl mx-auto"
                    >
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-4">
                            Innovation &amp; Technology Leadership Programs
                        </p>
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                            From Ideas to Impact. <br />
                            <span className="text-[hsl(var(--orange-action))]">From AI Buzz to Real Results.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-light">
                            Practical workshops, projects, and keynotes in Design Thinking Innovation and AI Leadership—
                            designed to move your organization forward.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center text-sm md:text-base font-semibold text-[hsl(var(--orange-action))]">
                            <span className="flex items-center gap-2"><Award size={20} /> Prof. David Wittenberg</span>
                            <span className="flex items-center gap-2 text-gray-400">|</span>
                            <span className="flex items-center gap-2"><Lightbulb size={20} /> Innovation</span>
                            <span className="flex items-center gap-2 text-gray-400">|</span>
                            <span className="flex items-center gap-2"><Bot size={20} /> AI Leadership</span>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* The Context */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">
                                The Context
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">
                                Your Leaders Are Asking About AI. <br />Are You Ready?
                            </h3>
                            <p className="text-lg text-muted-foreground mb-6">
                                Organizations that lead on innovation and technology today outpace everyone else tomorrow.
                                The challenge: most leaders don&apos;t know where to start.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Leaders want to sound well-informed when they talk about AI",
                                    "Teams want to use AI to improve their own productivity",
                                    "Organizations need to apply AI to improve business outcomes",
                                    "Everyone needs a repeatable system for consistent innovation",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2
                                            className="text-[hsl(var(--orange-action))] shrink-0 mt-1"
                                            size={20}
                                        />
                                        <span className="text-slate-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="bg-white p-6 rounded-xl border-l-4 border-[hsl(var(--orange-action))] shadow-sm">
                                <p className="text-xl font-semibold text-slate-800 italic">
                                    "The best system for consistent, profitable innovation is Design Thinking — a five-step,
                                    human-centered process that produces solutions that add value."
                                </p>
                                <p className="text-sm text-muted-foreground mt-2">— Prof. David Wittenberg</p>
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
                                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
                                alt="Workshop participants"
                                className="relative rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Two Tracks */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[hsl(var(--orange-action))] opacity-5 skew-x-12"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">
                            Two Program Tracks
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            Innovation. AI Leadership.
                        </h3>
                        <p className="text-xl text-gray-300">
                            Separate tracks, each with multiple delivery formats—from half-day workshops to multi-week projects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Design Thinking & Innovation",
                                icon: Lightbulb,
                                desc: "A five-step, human-centered process that consistently produces solutions people actually adopt. Projects start with a quantitative goal—not a solution—and typically run 6–13 weeks with 6–20 team members.",
                                bullets: [
                                    "Fact-based, repeatable, and human-centered",
                                    "Uncovers high-value insights before ideation",
                                    "Produces solutions that are meaningful, viable, and accepted",
                                    "~200 man-hours per project",
                                ],
                            },
                            {
                                title: "AI Leadership",
                                icon: Bot,
                                desc: "Not a tech program—a leadership program. Designed to build awareness, shift attitudes, and identify business opportunities for AI adoption, so leaders can guide their teams with confidence.",
                                bullets: [
                                    "Build awareness and comfort with AI",
                                    "Identify real business opportunities for AI",
                                    "Prepare leaders to lead digital transformation",
                                    "No deep tech background required",
                                ],
                            },
                        ].map((track, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <div className="w-16 h-16 bg-[hsl(var(--orange-action))] rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-orange-500/20">
                                    <track.icon size={32} />
                                </div>
                                <h4 className="text-2xl font-bold mb-4">{track.title}</h4>
                                <p className="text-gray-300 mb-6 leading-relaxed">{track.desc}</p>
                                <ul className="space-y-2">
                                    {track.bullets.map((b, j) => (
                                        <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                                            <CheckCircle2 size={16} className="text-[hsl(var(--orange-action))] shrink-0 mt-0.5" />
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Innovation Formats */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-[hsl(var(--orange-action))] rounded-xl flex items-center justify-center">
                            <Lightbulb size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm font-bold uppercase tracking-wider text-[hsl(var(--orange-action))]">
                                Track 1
                            </p>
                            <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                                Innovation Delivery Formats
                            </h3>
                        </div>
                    </div>
                    <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
                        From full Design Thinking projects to keynotes—choose the format that fits your organization&apos;s
                        readiness, timeline, and budget.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {innovationFormats.map((item, i) => (
                            <FormatCard
                                key={i}
                                item={item}
                                index={i}
                                accentClass="bg-[hsl(var(--orange-action))]"
                                checkClass="text-[hsl(var(--orange-action))]"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Formats */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-[hsl(var(--blue-tech))] rounded-xl flex items-center justify-center">
                            <Bot size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm font-bold uppercase tracking-wider text-[hsl(var(--blue-tech))]">
                                Track 2
                            </p>
                            <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                                AI Leadership Delivery Formats
                            </h3>
                        </div>
                    </div>
                    <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
                        Programs focused on awareness, attitudes, and opportunity identification—not technical training.
                        Built for leaders who need to guide their organizations through AI adoption.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {aiFormats.map((item, i) => (
                            <FormatCard
                                key={i}
                                item={item}
                                index={i}
                                accentClass="bg-[hsl(var(--blue-tech))]"
                                checkClass="text-[hsl(var(--blue-tech))]"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why David */}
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
                            <video
                                src={DavidVideo}
                                controls
                                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] mb-6"
                            />
                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 text-center relative z-10">
                                <p className="font-display font-bold text-2xl text-slate-900">David Wittenberg</p>
                                <p className="text-[hsl(var(--orange-action))] font-medium">
                                    Chief Innovation Officer at 10xGrowth
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 lg:order-2"
                        >
                            <h2 className="text-xl text-[hsl(var(--orange-action))] font-bold uppercase tracking-wider mb-3">
                                Who Delivers This
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">
                                Professor David Wittenberg
                            </h3>

                            <div className="space-y-5">
                                {[
                                    "50 years of hands-on consulting, training, and executive coaching",
                                    "Former CEO of an innovation consultancy and professor of innovation",
                                    "Author of The Executive's Guide to Innovation",
                                    "Applied Design Thinking to challenges worth hundreds to thousands of crores",
                                    "Chief Innovation Officer at 10xGrowth",
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <CheckCircle2
                                            className="text-[hsl(var(--orange-action))] shrink-0 mt-1"
                                            size={22}
                                        />
                                        <p className="text-lg text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 p-6 bg-slate-50 rounded-xl border border-slate-200">
                                <p className="text-xl font-display font-bold text-slate-900 text-center italic">
                                    "Innovation succeeds when insight comes before ideas."
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Meet David CTA */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.65)] backdrop-blur-sm">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.2fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--orange-action))]">
                                    Meet David
                                </p>
                                <h2 className="text-2xl font-display font-bold md:text-3xl">
                                    Want the full story behind David&apos;s perspective, experience, and leadership journey?
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300">
                                    Visit Prof. David Wittenberg&apos;s introduction page to learn more about his background,
                                    watch his videos, and see the experience behind this work.
                                </p>
                            </div>
                            <div className="flex items-center md:justify-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--orange-action))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--orange-action))/90] md:w-auto"
                                >
                                    <Link href="/David-Wittenberg" className="inline-flex items-center justify-center gap-2">
                                        View David&apos;s Introduction
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How to Engage */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--orange-action))] rounded-bl-full opacity-10"></div>

                        <h2 className="text-3xl font-display font-bold mb-3 text-center">How Can We Serve You?</h2>
                        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
                            Whether you want to spark innovation, adopt AI, or do both—there&apos;s a format that fits.
                            Reach out to explore the right program for your organization.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                            <div>
                                <h4 className="font-bold text-green-600 mb-4 flex items-center gap-2">
                                    <CheckCircle2 size={20} /> This Is For You If...
                                </h4>
                                <ul className="space-y-3">
                                    {[
                                        "You lead a team of managers or senior employees",
                                        "You want a repeatable innovation process",
                                        "You want your leaders AI-ready—without a tech bootcamp",
                                        "You need results, not just awareness",
                                        "Budget matters and you want transparent pricing",
                                    ].map((item, i) => (
                                        <li key={i} className="text-slate-700 text-sm flex gap-2">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-5 text-lg">Contact David directly</h4>
                                <div className="space-y-4">
                                    <a
                                        href="mailto:david@10xGrowth.com"
                                        className="flex items-center gap-3 text-slate-700 hover:text-[hsl(var(--orange-action))] transition-colors"
                                    >
                                        <div className="w-9 h-9 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                                            <Mail size={16} />
                                        </div>
                                        <span className="font-medium">david@10xGrowth.com</span>
                                    </a>
                                    <a
                                        href="tel:+917045245483"
                                        className="flex items-center gap-3 text-slate-700 hover:text-[hsl(var(--orange-action))] transition-colors"
                                    >
                                        <div className="w-9 h-9 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                                            <Phone size={16} />
                                        </div>
                                        <span className="font-medium">+91 70452 45483</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="text-center pt-8 border-t border-slate-200">
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    asChild
                                    className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white h-12 px-8 rounded-full shadow-lg"
                                >
                                    <Link href="/David-Innovation-Strategy-Leadership">
                                        See the Full Innovation Framework
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="h-12 px-8 rounded-full"
                                >
                                    <Link href="/David-Wittenberg">
                                        Meet Prof. David Wittenberg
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
