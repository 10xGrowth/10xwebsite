'use client';

/**
 * VERTICAL PAGE TEMPLATE — Higher Education
 *
 * This file follows the "Vertical" pattern used for sector-specific offerings.
 * To create a new vertical (NGO, Travel, etc.), duplicate this file and:
 *   1. Replace verticalMeta (name, tagline, badge, heroImage, accentColor)
 *   2. Replace context, vision, services, expertProfile, quotes, and cta sections
 *   3. Update the route in apps/10xgrowth/src/app/vertical/<name>/page.tsx
 */

import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import {
    GraduationCap,
    Lightbulb,
    Users,
    BookOpen,
    FlaskConical,
    Building2,
    ArrowRight,
    CheckCircle2,
    Quote,
    MessageCircle,
    Mail,
    Award,
    Star,
    Target,
} from "lucide-react";

/* ──────────────────────────────────────────────
   DATA — swap these out for each new vertical
────────────────────────────────────────────── */

const verticalMeta = {
    badge: "Vertical: Higher Education",
    headline: "Taking Higher Education Institutions to the Next Level",
    subheadline:
        "Helping HEIs produce work-ready graduates, equip future leaders, deliver student-centered education, and conduct high-impact research.",
    heroImage:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop",
    leadName: "Prof. David Wittenberg",
    leadTitle: "Chief Innovation Officer, 10xGrowth",
};

const contextPoints = [
    "The Indian higher education sector has made great strides since independence, yet we still have far to go before taking our rightful place among global leaders.",
    "The NEP 2020 set noble goals, but implementation remains incomplete.",
    "The rapid development of artificial intelligence has already disrupted the education sector — and promises to make an even greater impact.",
    "HEIs are caught between the conflicting demands of parents, students, faculty, employers, and the government.",
];

const vision = [
    {
        icon: Star,
        title: "Equip the Next Generation of Leaders",
        body: "Inculcate the values and develop the leadership skills students will carry as they lead India's growth. Students in leading countries are given real opportunities to lead and are expected to conduct themselves with moral excellence.",
    },
    {
        icon: Target,
        title: "Produce Work-Ready Graduates",
        body: "Give students more than knowledge — give them the hard and soft skills to contribute professionally from their first day on the job. In world-class HEIs, school is like work: real-world issues, self-managed teams, professional-grade output.",
    },
    {
        icon: BookOpen,
        title: "Deliver Student-Centered Education",
        body: "Move beyond the centuries-old teacher-centered model. Students must stop being passive consumers of a teacher's knowledge. They must deal with real-world issues, work in self-managed teams, and produce professional-grade output.",
    },
    {
        icon: FlaskConical,
        title: "Conduct High-Impact Research",
        body: "Move beyond research that is never cited and probably never read. Where university research produces valuable breakthroughs, governments and companies invest billions. India must build that ecosystem.",
    },
];

const services = [
    {
        icon: Building2,
        area: "Change in the Administration",
        items: ["Program Design and Development", "Admissions Policies and Procedures", "International Tie-Ups"],
        color: "bg-blue-600",
        lightColor: "bg-blue-50",
        textColor: "text-blue-700",
    },
    {
        icon: GraduationCap,
        area: "Change in the Classroom",
        items: ["Faculty Development Workshops", "Curriculum Design and Planning", "Assessment Methods and Instruments"],
        color: "bg-emerald-600",
        lightColor: "bg-emerald-50",
        textColor: "text-emerald-700",
    },
    {
        icon: FlaskConical,
        area: "Change in the Research Facility",
        items: ["Planning and Set-Up", "Grant Applications", "Commercial Projects"],
        color: "bg-violet-600",
        lightColor: "bg-violet-50",
        textColor: "text-violet-700",
    },
    {
        icon: Users,
        area: "Change Among Stakeholders",
        items: ["Government Relations", "Industry Relations", "Alumni Relations"],
        color: "bg-orange-600",
        lightColor: "bg-orange-50",
        textColor: "text-orange-700",
    },
];

const expertProfile = {
    name: "Prof. David Wittenberg",
    title: "Chief Innovation Officer at 10xGrowth",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    bio: "David's career spans more than 50 years of management consulting, training, and executive coaching for Reliance Industries, Tata Sons, Aditya Birla, SAIL, Nestle, SAP, Cognizant, JCB, Mahindra, and Accenture.",
    highlights: [
        "Founded University 4.0 — faculty development programs for HEIs",
        "Professor of Entrepreneurial Innovation at Atlas SkillTech University, Mumbai (2016–2025)",
        "Guest lecturer at universities on three continents",
        "Author of The Executive's Guide to Innovation",
        "Holds two patents; has created four business solutions each generating $1M+",
    ],
    email: "david@10xGrowth.com",
};

const quotes = [
    "No one learns anything by listening to a lecture.",
    "What students do at the university should be like what professionals do at the office.",
    "We must stop graduating parrots and monkeys.",
    "The five advanced thinking skills we must teach and assess are critical thinking, design thinking, computational thinking, systems thinking, and strategic thinking.",
    "If 40% correct is not acceptable in manufacturing, then 40% should not be a passing mark in academia.",
    "Your parents never write exams at work. If the only skill you demonstrate at the university is clearing exams, then you are not ready for work.",
];

const whatsappNumber = "919820020753";
const whatsappMessage =
    "Hi, I'm interested in learning how 10xGrowth can help our Higher Education Institution. Could we schedule a conversation?";

/* ──────────────────────────────────────────────
   COMPONENT
────────────────────────────────────────────── */

export default function HigherEducation() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* ── Hero ── */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: `url('${verticalMeta.heroImage}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center top",
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                            <GraduationCap size={16} className="text-[hsl(var(--orange-action))]" />
                            <span className="text-sm font-semibold text-white/90 tracking-wide">
                                {verticalMeta.badge}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                            {verticalMeta.headline}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light leading-relaxed">
                            {verticalMeta.subheadline}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
                            <span className="flex items-center gap-2 text-[hsl(var(--orange-action))]">
                                <Award size={18} />
                                {verticalMeta.leadName}
                            </span>
                            <span className="text-white/30">|</span>
                            <span className="text-white/70">{verticalMeta.leadTitle}</span>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button
                                asChild
                                className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white h-12 px-8 rounded-full shadow-lg font-semibold"
                            >
                                <a
                                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2"
                                >
                                    <MessageCircle size={20} />
                                    Talk to David on WhatsApp
                                </a>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="border-white/30 text-white hover:bg-white/10 h-12 px-8 rounded-full"
                            >
                                <Link href="/David-Wittenberg" className="flex items-center gap-2">
                                    Meet Prof. David
                                    <ArrowRight size={16} />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* ── Context ── */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                                The Challenge
                            </p>
                            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">
                                Indian Higher Education at a Crossroads
                            </h2>
                            <ul className="space-y-5">
                                {contextPoints.map((point, i) => (
                                    <li key={i} className="flex gap-4">
                                        <CheckCircle2
                                            size={22}
                                            className="text-[hsl(var(--orange-action))] shrink-0 mt-0.5"
                                        />
                                        <p className="text-slate-700 text-lg leading-relaxed">{point}</p>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg">
                                <div className="w-12 h-12 bg-[hsl(var(--orange-action))] rounded-xl flex items-center justify-center mb-6">
                                    <Lightbulb size={24} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                    At 10x Growth, we envision Indian higher education as the envy of the entire world.
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Equip the next generation of India's leaders",
                                        "Produce work-ready graduates",
                                        "Deliver student-centered education",
                                        "Conduct high-impact research",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-2 h-2 bg-[hsl(var(--orange-action))] rounded-full shrink-0" />
                                            <span className="text-slate-700 font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Four Pillars of Vision ── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                            Four Pillars
                        </p>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
                            What World-Class HEIs Must Achieve
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {vision.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex gap-6 p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-[hsl(var(--orange-action))/30] hover:shadow-lg transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-[hsl(var(--orange-action))] rounded-xl flex items-center justify-center shrink-0 shadow-md shadow-orange-500/20">
                                    <item.icon size={26} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{item.body}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Four Areas of Service ── */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(var(--orange-action))] opacity-5 skew-x-12 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                            How We Raise the Bar
                        </p>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            Four Areas of Transformation
                        </h2>
                        <p className="text-xl text-gray-300">
                            Your institution will advance toward world-class to the extent your stakeholders are willing
                            to embrace change. We support your change management and leadership in four ways.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors"
                            >
                                <div className={`h-1.5 ${service.color}`} />
                                <div className="p-8">
                                    <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-5 shadow-lg`}>
                                        <service.icon size={22} className="text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{service.area}</h3>
                                    <ul className="space-y-3">
                                        {service.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-3 text-gray-300">
                                                <CheckCircle2 size={16} className="text-white/50 shrink-0 mt-0.5" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Expert Profile (David) ── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2 relative"
                        >
                            <div className="absolute -inset-4 bg-[hsl(var(--orange-action))] rounded-3xl opacity-5 blur-2xl" />
                            <div className="relative bg-slate-100 rounded-3xl overflow-hidden aspect-[4/5]">
                                <img
                                    src={expertProfile.image}
                                    alt={expertProfile.name}
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                            <div className="absolute -bottom-4 left-4 right-4 bg-white rounded-xl shadow-xl p-4 border border-slate-100">
                                <p className="font-display font-bold text-slate-900">{expertProfile.name}</p>
                                <p className="text-sm text-[hsl(var(--orange-action))] font-medium">{expertProfile.title}</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="lg:col-span-3 pt-8 lg:pt-0"
                        >
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                                Your Lead Expert
                            </p>
                            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
                                {expertProfile.name}
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">{expertProfile.bio}</p>

                            <div className="space-y-4 mb-8">
                                {expertProfile.highlights.map((h, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <CheckCircle2
                                            size={20}
                                            className="text-[hsl(var(--orange-action))] shrink-0 mt-0.5"
                                        />
                                        <p className="text-slate-700">{h}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href={`mailto:${expertProfile.email}`}
                                    className="flex items-center gap-2 text-slate-700 hover:text-[hsl(var(--orange-action))] transition-colors font-medium"
                                >
                                    <Mail size={18} />
                                    {expertProfile.email}
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Philosophy Quotes ── */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                            A Philosophy for Change
                        </p>
                        <h2 className="text-4xl font-display font-bold text-slate-900">
                            In David's Own Words
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quotes.map((q, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                <Quote
                                    size={28}
                                    className="text-[hsl(var(--orange-action))] opacity-40 mb-3"
                                />
                                <p className="text-slate-800 font-medium italic leading-relaxed">{q}</p>
                                <p className="text-sm text-muted-foreground mt-4">— Prof. David Wittenberg</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-[hsl(var(--orange-action))] rounded-bl-full opacity-10 pointer-events-none" />

                        <div className="text-center mb-10">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--orange-action))] mb-3">
                                How Can We Serve You?
                            </p>
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                                Ready to Transform Your Institution?
                            </h2>
                            <p className="text-gray-300 text-lg max-w-xl mx-auto">
                                Reach out to Prof. David Wittenberg directly to explore how we can partner with your HEI
                                to raise the bar on every dimension.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                            {[
                                { label: "50+ years", sub: "of consulting & coaching" },
                                { label: "3 continents", sub: "of guest lecturing" },
                                { label: "HEI specialist", sub: "University 4.0 founder" },
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className="text-center bg-white/5 rounded-xl p-4 border border-white/10"
                                >
                                    <p className="text-2xl font-bold text-[hsl(var(--orange-action))]">{stat.label}</p>
                                    <p className="text-sm text-gray-400 mt-1">{stat.sub}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                asChild
                                className="bg-[hsl(var(--orange-action))] hover:bg-[hsl(var(--orange-action))/90] text-white h-14 px-8 rounded-full shadow-lg text-base font-semibold"
                            >
                                <a
                                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3"
                                >
                                    <MessageCircle size={22} />
                                    WhatsApp David — +91 98200 20753
                                </a>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="border-white/30 text-white hover:bg-white/10 h-14 px-8 rounded-full text-base"
                            >
                                <Link href="/David-Wittenberg" className="flex items-center gap-2">
                                    Meet Prof. David Wittenberg
                                    <ArrowRight size={16} />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
