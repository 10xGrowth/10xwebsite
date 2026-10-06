'use client';

import { useForm, type ControllerRenderProps } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    ArrowRight,
    BookOpenCheck,
    FileSearch,
    Headphones,
    Landmark,
    MessageCircle,
    Plus,
    ScrollText,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SavingsEstimator } from "@/components/e31/SavingsEstimator";
import {
    E31_APPLIANCE_IMAGE,
    E31_LOGO,
    KARAN_WHATSAPP_DISPLAY,
    KARAN_WHATSAPP_HREF,
    e31Faqs,
} from "@/components/e31/content";
import { useContact } from "@/hooks/use-contact";
import { Input } from "@platform/ui/components/input";
import { Textarea } from "@platform/ui/components/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@platform/ui/components/form";
import karanImage from "@/assets/karan.jpeg";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const worries = [
    {
        n: "01",
        title: "“Where does our data actually go?”",
        body: "Every prompt sent to a cloud AI service is processed on someone else's servers. For a bank or an insurer, that's a hard conversation with risk, compliance and audit, and often the reason AI pilots never leave the pilot stage.",
    },
    {
        n: "02",
        title: "“Why does the bill keep growing?”",
        body: "Usage-based pricing means the more your teams enjoy using AI, the more you pay. There's rarely a ceiling, and every new use case quietly adds to the meter.",
    },
];

const bfsiUses = [
    { icon: Landmark, title: "Credit & underwriting", body: "Summarise financials and draft credit notes from your own documents." },
    { icon: FileSearch, title: "KYC & AML review", body: "Read and cross-check customer documents without them leaving your network." },
    { icon: ScrollText, title: "Policies & circulars", body: "Ask questions of internal policies and regulatory circulars, with citations." },
    { icon: ShieldCheck, title: "Claims & operations", body: "Triage claims, pull out key details and draft first responses." },
    { icon: Headphones, title: "Service copilots", body: "Help agents answer faster, grounded in your product and process docs." },
    { icon: BookOpenCheck, title: "Internal knowledge", body: "A private assistant for every team, across every department." },
];

const riskQuestions = [
    { q: "Where does the data live?", a: "On your premises, on hardware you own. It can run with no path to the internet at all." },
    { q: "Can we prove nothing was altered?", a: "Sealed, tamper-evident hardware and continuous integrity checks produce evidence you can hand to auditors." },
    { q: "Who used AI, and for what?", a: "Every request is logged locally. It's your record, not a vendor's retention policy." },
    { q: "What if a vendor changes its terms?", a: "Your AI runs on hardware you own, so access doesn't depend on someone else's pricing, uptime or policy." },
];

const substrate = [
    { n: 1, sym: "Me", name: "Memory", body: "Assistants that remember context across sessions." },
    { n: 2, sym: "Rt", name: "Retrieval", body: "Answers grounded in your documents, with citations." },
    { n: 3, sym: "In", name: "Inference", body: "Your chosen models, served locally behind one API." },
    { n: 4, sym: "Ad", name: "Adaptation", body: "Fine-tune open models on your data, on-premise." },
    { n: 5, sym: "Ev", name: "Evaluation", body: "Tracing and quality checks for every AI operation." },
    { n: 6, sym: "Wa", name: "Watchman", body: "Integrity verification and tamper-evident logs." },
    { n: 7, sym: "Lb", name: "Local Bridge", body: "Connects only to the systems you approve." },
];

const deliveryModels = [
    { title: "Branded appliance", body: "Your own application, sealed onto Czar and delivered under your name." },
    { title: "Team appliance", body: "A private AI workspace where your teams run the internal apps they need." },
    { title: "Platform direct", body: "Just the platform and its APIs, for engineering teams who build everything themselves." },
];

const steps = [
    { title: "A coffee-length chat", body: "Thirty relaxed minutes about how you use AI today and what's on your mind." },
    { title: "Your numbers, together", body: "We look at your current AI spend and the use cases you care about." },
    { title: "An honest view", body: "A clear estimate, and a straight answer on whether an appliance fits." },
    { title: "A pilot, on your premises", body: "If it makes sense, you try it where your data already lives." },
];

const enterprises = ["Healthcare", "Legal", "Manufacturing", "Government", "Critical infrastructure", "Conglomerates"];

const enquirySchema = z.object({
    name: z.string().trim().min(1, "Please tell us your name"),
    company: z.string().trim().min(1, "Which organisation are you with?"),
    role: z.string().trim().optional(),
    email: z.string().trim().email("That email doesn't look quite right"),
    phone: z.string().trim().min(7, "A phone number helps Karan reach you"),
    message: z.string().trim().optional(),
});

type EnquiryForm = z.infer<typeof enquirySchema>;

const fieldClass =
    "h-12 rounded-xl border-[var(--e31-line)] bg-white px-4 text-[15px] text-[var(--e31-ink)] shadow-none placeholder:text-[var(--e31-ink-faint)] focus-visible:ring-1 focus-visible:ring-[var(--e31-brass)] focus-visible:ring-offset-0";

function ElementTile({
    n,
    sym,
    name,
    tone = "light",
    className = "",
}: {
    n: number | string;
    sym: string;
    name: string;
    tone?: "light" | "dark";
    className?: string;
}) {
    const dark = tone === "dark";
    return (
        <div
            className={`relative flex aspect-square flex-col justify-between rounded-[10px] border p-2.5 ${dark
                ? "border-[#f6f1e8]/70 bg-[var(--e31-ink)] text-[var(--e31-paper)]"
                : "border-[var(--e31-ink)] bg-[var(--e31-paper)] text-[var(--e31-ink)]"
                } ${className}`}
            aria-hidden="true"
        >
            <span className="e31-mono text-[10px] leading-none">{n}</span>
            <span className="e31-display text-center text-[2.1em] leading-none text-[var(--e31-brass)]">{sym}</span>
            <span className="e31-mono truncate text-[8px] uppercase leading-none tracking-[0.18em] opacity-70">{name}</span>
        </div>
    );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
    return (
        <p
            className={`e31-mono mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] ${light ? "text-[var(--e31-brass)]" : "text-[var(--e31-brass-deep)]"
                }`}
        >
            <span className="h-px w-8 bg-current opacity-60" />
            {children}
        </p>
    );
}

export default function E31Czar() {
    const form = useForm<EnquiryForm>({
        resolver: zodResolver(enquirySchema),
        defaultValues: { name: "", company: "", role: "", email: "", phone: "", message: "" },
    });
    const contactMutation = useContact();

    const onSubmit = (data: EnquiryForm) => {
        const lines = [
            `Organisation: ${data.company}`,
            data.role ? `Role: ${data.role}` : null,
            "",
            data.message || "(no message)",
        ].filter((line) => line !== null);

        contactMutation.mutate(
            {
                name: data.name,
                email: data.email,
                phone: data.phone,
                subject: "E31 Czar Secure AI Appliance Enquiry",
                message: lines.join("\n"),
            },
            { onSuccess: () => form.reset() }
        );
    };

    const shareEstimate = (summary: string) => {
        const current = form.getValues("message");
        form.setValue("message", current ? `${current}\n\n${summary}` : summary);
        document.getElementById("talk")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="e31-page min-h-screen overflow-x-hidden selection:bg-[#b08d57]/25">
            <Navigation />

            {/* ── Hero ── */}
            <section className="e31-grain relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
                <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#b08d57]/15 blur-[120px]" />
                <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
                    <motion.div variants={stagger} initial="hidden" animate="show">
                        <motion.div variants={fadeUp} className="mb-10 flex items-center gap-4">
                            <Image src={E31_LOGO} alt="Element 31" width={44} height={44} unoptimized priority className="rounded-lg" />
                            <span className="e31-mono text-xs uppercase tracking-[0.25em] text-[var(--e31-ink-soft)]">
                                Element 31 <span className="mx-1 text-[var(--e31-brass)]">×</span> 10xGrowth
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="e31-display mb-8 text-[44px] text-[var(--e31-ink)] sm:text-6xl lg:text-[76px]">
                            Your AI, kept close.
                            <br />
                            <em className="text-[var(--e31-brass-deep)]">Your bills, kept small.</em>
                        </motion.h1>

                        <motion.p variants={fadeUp} className="mb-5 max-w-xl text-lg leading-relaxed text-[var(--e31-ink-soft)] md:text-xl">
                            Element 31 builds <strong className="font-semibold text-[var(--e31-ink)]">Czar</strong>, a sealed AI appliance and the
                            software to run it. Your models and data stay inside your own walls, and your AI costs stop
                            climbing with every prompt.
                        </motion.p>
                        <motion.p variants={fadeUp} className="mb-10 max-w-xl text-base leading-relaxed text-[var(--e31-ink-faint)]">
                            Through our partnership, 10xGrowth helps banks, insurers and large enterprises in India explore
                            whether it&apos;s right for them.
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                            <a
                                href="#talk"
                                className="group inline-flex items-center gap-3 rounded-full bg-[var(--e31-ink)] py-3.5 pl-6 pr-3.5 text-[15px] font-medium text-[var(--e31-paper)] transition-transform hover:-translate-y-0.5"
                            >
                                Start a conversation
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--e31-brass)] transition-transform group-hover:translate-x-0.5">
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </a>
                            <a
                                href={KARAN_WHATSAPP_HREF}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--e31-ink)] underline decoration-[var(--e31-brass)] decoration-1 underline-offset-[6px] hover:decoration-2"
                            >
                                <MessageCircle className="h-4 w-4 text-[#1fa855]" />
                                Or say hello on WhatsApp
                            </a>
                        </motion.div>

                        <motion.ul
                            variants={fadeUp}
                            className="e31-mono mt-14 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-[var(--e31-ink-faint)]"
                        >
                            <li>Sealed &amp; tamper-evident</li>
                            <li className="text-[var(--e31-brass)]">·</li>
                            <li>Air-gap capable</li>
                            <li className="text-[var(--e31-brass)]">·</li>
                            <li>Fixed, predictable cost</li>
                        </motion.ul>
                    </motion.div>

                    {/* Vitrine */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative mx-auto w-full max-w-[520px]"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#05080d] shadow-[0_60px_120px_-50px_rgba(15,27,45,0.7)] ring-1 ring-[#0f1b2d]/10">
                            <Image
                                src={E31_APPLIANCE_IMAGE}
                                alt="Czar by Element 31: a sealed, secure AI appliance with DC in, 5GbE, four 25GbE SFP28 ports and a service panel"
                                fill
                                priority
                                sizes="(min-width: 1024px) 520px, 100vw"
                                className="scale-110 object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05080d] to-transparent" />
                            <p className="e31-mono absolute bottom-6 left-0 right-0 text-center text-[10px] uppercase tracking-[0.35em] text-[#f6f1e8]/60">
                                Czar · Rev A · Assembled in the USA
                            </p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, rotate: -8, scale: 0.9 }}
                            animate={{ opacity: 1, rotate: -4, scale: 1 }}
                            transition={{ duration: 0.9, delay: 0.9 }}
                            className="absolute -left-4 -top-6 w-24 text-[15px] md:-left-10 md:w-28 md:text-base"
                        >
                            <ElementTile n={31} sym="Ga" name="Gallium" className="shadow-xl" />
                        </motion.div>

                        <motion.a
                            href="#story"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 1.1 }}
                            className="group absolute -bottom-8 right-4 max-w-[250px] rounded-2xl border border-[var(--e31-line)] bg-[var(--e31-paper)] p-5 shadow-2xl md:-right-8"
                        >
                            <p className="e31-display text-4xl text-[var(--e31-ink)]">−82.4%</p>
                            <p className="mt-1 text-sm leading-snug text-[var(--e31-ink-soft)]">
                                monthly AI spend at a listed financial services firm
                            </p>
                            <p className="e31-mono mt-3 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[var(--e31-brass-deep)]">
                                Read the story <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                            </p>
                        </motion.a>
                    </motion.div>
                </div>
            </section>

            {/* ── The two worries ── */}
            <section className="relative border-t border-[var(--e31-line)] py-24 md:py-32">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                        <SectionLabel>The honest version</SectionLabel>
                        <h2 className="e31-display text-4xl text-[var(--e31-ink)] md:text-[52px]">
                            Almost every leader we talk to has the same two worries about AI.
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="space-y-10"
                    >
                        {worries.map((w) => (
                            <motion.div key={w.n} variants={fadeUp} className="grid grid-cols-[auto_1fr] gap-6">
                                <span className="e31-mono pt-2 text-sm text-[var(--e31-brass)]">{w.n}</span>
                                <div>
                                    <h3 className="e31-display mb-3 text-2xl text-[var(--e31-ink)] md:text-[28px]">{w.title}</h3>
                                    <p className="text-[17px] leading-relaxed text-[var(--e31-ink-soft)]">{w.body}</p>
                                </div>
                            </motion.div>
                        ))}
                        <motion.p
                            variants={fadeUp}
                            className="ml-12 border-l-2 border-[var(--e31-brass)] pl-6 text-lg leading-relaxed text-[var(--e31-ink)]"
                        >
                            Czar quietly answers both. AI runs on hardware you own, inside your security perimeter,
                            at a cost you can actually plan for.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* ── Case study ── */}
            <section id="story" className="relative scroll-mt-20 overflow-hidden bg-[var(--e31-ink)] py-24 text-[var(--e31-paper)] md:py-32">
                <div className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#b08d57]/15 blur-[140px]" />
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="max-w-4xl">
                        <SectionLabel light>Case study · Public financial services</SectionLabel>
                        <h2 className="e31-display text-4xl md:text-[56px]">
                            A listed financial services firm cut its AI bill by <em className="text-[var(--e31-brass)]">82.4%</em>, and
                            brought every prompt back in-house.
                        </h2>
                    </motion.div>

                    {/* Stat tiles */}
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="mt-16 grid gap-4 sm:grid-cols-3"
                    >
                        {[
                            { k: "82.4%", label: "Lower monthly AI spend", n: "01" },
                            { k: "$444,960", label: "Projected saving each year", n: "02" },
                            { k: "100%", label: "Data kept on their own premises", n: "03" },
                        ].map((s) => (
                            <motion.div
                                key={s.k}
                                variants={fadeUp}
                                className="relative rounded-2xl border border-[#f6f1e8]/15 bg-[#f6f1e8]/[0.03] p-6"
                            >
                                <span className="e31-mono absolute right-5 top-5 text-[10px] text-[#f6f1e8]/40">{s.n}</span>
                                <p className="e31-display text-5xl text-[var(--e31-paper)] sm:text-4xl lg:text-6xl">{s.k}</p>
                                <p className="mt-3 text-sm text-[#f6f1e8]/65">{s.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Before / after */}
                    <div className="mt-16 rounded-3xl border border-[#f6f1e8]/10 p-6 md:p-10">
                        <p className="e31-mono mb-8 text-[11px] uppercase tracking-[0.25em] text-[#f6f1e8]/50">Monthly AI spend</p>
                        <div className="space-y-7">
                            <div>
                                <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
                                    <span className="text-[#f6f1e8]/70">Before · metered cloud AI</span>
                                    <span className="e31-mono text-[var(--e31-paper)]">$45,000</span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-[#f6f1e8]/10">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "100%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                                        className="h-full rounded-full bg-[#f6f1e8]/55"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
                                    <span className="text-[#f6f1e8]/70">After · their own Element 31 appliance</span>
                                    <span className="e31-mono text-[var(--e31-brass)]">$7,920</span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-[#f6f1e8]/10">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "17.6%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                        className="h-full rounded-full bg-[var(--e31-brass)]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Narrative */}
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="mt-16 grid gap-10 md:grid-cols-3"
                    >
                        {[
                            {
                                h: "Where they started",
                                p: "Cloud AI had become popular across teams, and the bill had grown to $40,000–50,000 a month with no ceiling in sight. Meanwhile, every prompt was being processed on third-party servers, which worried risk, compliance and audit.",
                            },
                            {
                                h: "What changed",
                                p: "Element 31 placed a sealed, air-gap capable appliance inside their own environment. Inference now runs on hardware they own, and teams kept working exactly as before, with no new habits to learn.",
                            },
                            {
                                h: "What it means",
                                p: "A fixed, predictable cost instead of a meter. A full, self-hosted log of AI usage. And integrity evidence they can hand to auditors and examiners whenever they're asked.",
                            },
                        ].map((c) => (
                            <motion.div key={c.h} variants={fadeUp} className="border-t border-[#f6f1e8]/15 pt-6">
                                <h3 className="e31-display mb-3 text-2xl">{c.h}</h3>
                                <p className="leading-relaxed text-[#f6f1e8]/70">{c.p}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    <figure className="mx-auto mt-20 max-w-3xl text-center">
                        <blockquote className="e31-display text-3xl italic text-[var(--e31-paper)] md:text-[42px]">
                            “The appliance made AI cheaper. Substrate made it defensible.”
                        </blockquote>
                        <figcaption className="e31-mono mt-6 text-[11px] uppercase tracking-[0.25em] text-[var(--e31-brass)]">
                            From the Element 31 case study
                        </figcaption>
                    </figure>

                    <p className="mx-auto mt-14 max-w-3xl text-center text-xs leading-relaxed text-[#f6f1e8]/40">
                        Client name withheld under a mutual confidentiality agreement. Savings are modelled on the client&apos;s
                        reported $40,000–50,000 monthly baseline (midpoint $45,000) and the 82.4% reduction achieved after deployment.
                    </p>
                </div>
            </section>

            {/* ── Your numbers ── */}
            <section className="e31-grain relative overflow-hidden py-24 md:py-32">
                <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                        <SectionLabel>Your numbers</SectionLabel>
                        <h2 className="e31-display mb-6 text-4xl text-[var(--e31-ink)] md:text-[52px]">
                            Curious what it could mean for you?
                        </h2>
                        <p className="mb-6 max-w-lg text-lg leading-relaxed text-[var(--e31-ink-soft)]">
                            Pop in roughly what you spend on cloud AI each month. It&apos;s only a rough sketch, but it&apos;s
                            often a useful place to start a conversation with your CFO.
                        </p>
                        <p className="max-w-lg text-[15px] leading-relaxed text-[var(--e31-ink-faint)]">
                            Nothing you type here is saved or sent anywhere unless you choose to share it with Karan.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                        <SavingsEstimator onShare={shareEstimate} />
                    </motion.div>
                </div>
            </section>

            {/* ── BFSI ── */}
            <section className="relative border-t border-[var(--e31-line)] bg-[#ede5d6]/50 py-24 md:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-16 max-w-3xl">
                        <SectionLabel>Made for BFSI</SectionLabel>
                        <h2 className="e31-display mb-6 text-4xl text-[var(--e31-ink)] md:text-[52px]">
                            For banks, insurers and lenders, and the people who audit them.
                        </h2>
                        <p className="text-lg leading-relaxed text-[var(--e31-ink-soft)]">
                            Financial institutions sit on some of the most sensitive data there is. Czar lets your teams use
                            AI on it every day, without that data ever leaving your building.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="grid gap-px overflow-hidden rounded-3xl border border-[var(--e31-line)] bg-[var(--e31-line)] sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {bfsiUses.map((u) => (
                            <motion.div key={u.title} variants={fadeUp} className="group bg-[var(--e31-paper)] p-7 transition-colors hover:bg-white">
                                <u.icon className="mb-5 h-6 w-6 text-[var(--e31-brass-deep)]" strokeWidth={1.5} />
                                <h3 className="e31-display mb-2 text-[22px] text-[var(--e31-ink)]">{u.title}</h3>
                                <p className="leading-relaxed text-[var(--e31-ink-soft)]">{u.body}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Risk team questions */}
                    <div className="mt-20 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                            <h3 className="e31-display mb-5 text-3xl text-[var(--e31-ink)] md:text-4xl">
                                The questions your risk team will ask, answered kindly.
                            </h3>
                            <p className="leading-relaxed text-[var(--e31-ink-soft)]">
                                Keeping AI and data on your own premises makes conversations about RBI and SEBI data-localisation
                                expectations, IRDAI guidelines and the DPDP Act far more straightforward. Your compliance team
                                will still have the final word, of course.
                            </p>
                        </motion.div>
                        <motion.dl
                            variants={stagger}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-80px" }}
                            className="divide-y divide-[var(--e31-line)] border-y border-[var(--e31-line)]"
                        >
                            {riskQuestions.map((r) => (
                                <motion.div key={r.q} variants={fadeUp} className="grid gap-2 py-6 sm:grid-cols-[0.8fr_1.2fr] sm:gap-8">
                                    <dt className="e31-display text-xl text-[var(--e31-ink)]">{r.q}</dt>
                                    <dd className="leading-relaxed text-[var(--e31-ink-soft)]">{r.a}</dd>
                                </motion.div>
                            ))}
                        </motion.dl>
                    </div>

                    <div className="mt-20 flex flex-col gap-5 rounded-3xl border border-[var(--e31-line)] bg-[var(--e31-paper)] p-7 md:flex-row md:items-center md:justify-between md:p-9">
                        <div>
                            <p className="e31-display text-2xl text-[var(--e31-ink)]">Not in financial services?</p>
                            <p className="mt-1 text-[var(--e31-ink-soft)]">
                                The same appliance serves any large enterprise with sensitive data or a growing AI bill.
                            </p>
                        </div>
                        <ul className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
                            {enterprises.map((e) => (
                                <li key={e} className="rounded-full border border-[var(--e31-line)] bg-white px-4 py-1.5 text-sm text-[var(--e31-ink-soft)]">
                                    {e}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── Inside: Substrate ── */}
            <section className="relative py-24 md:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
                        <div>
                            <SectionLabel>What&apos;s inside</SectionLabel>
                            <h2 className="e31-display text-4xl text-[var(--e31-ink)] md:text-[52px]">
                                One quiet box. Everything it takes to run AI well.
                            </h2>
                        </div>
                        <p className="text-lg leading-relaxed text-[var(--e31-ink-soft)]">
                            Underneath Czar is <strong className="font-semibold text-[var(--e31-ink)]">Substrate</strong>, the
                            software layer that turns a sealed appliance into a working, governable AI system. It arrives ready,
                            so the system you accept is the system you run.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:grid-cols-7"
                    >
                        {substrate.map((s) => (
                            <motion.div key={s.sym} variants={fadeUp} className="group">
                                <div className="max-w-[128px] text-[15px] transition-transform duration-300 group-hover:-translate-y-1">
                                    <ElementTile n={s.n} sym={s.sym} name={s.name} />
                                </div>
                                <p className="mt-3 text-sm leading-snug text-[var(--e31-ink-soft)]">{s.body}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="mt-20 grid gap-6 md:grid-cols-3">
                        {deliveryModels.map((d, i) => (
                            <div key={d.title} className="rounded-2xl border border-[var(--e31-line)] p-6">
                                <p className="e31-mono mb-4 text-[10px] uppercase tracking-[0.25em] text-[var(--e31-brass-deep)]">
                                    Way {String(i + 1).padStart(2, "0")}
                                </p>
                                <h3 className="e31-display mb-2 text-2xl text-[var(--e31-ink)]">{d.title}</h3>
                                <p className="leading-relaxed text-[var(--e31-ink-soft)]">{d.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How we'd begin ── */}
            <section className="relative border-t border-[var(--e31-line)] py-24 md:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-14 max-w-2xl">
                        <SectionLabel>How we&apos;d begin</SectionLabel>
                        <h2 className="e31-display mb-4 text-4xl text-[var(--e31-ink)] md:text-[52px]">No pressure. No jargon.</h2>
                        <p className="text-lg text-[var(--e31-ink-soft)]">And if it isn&apos;t a fit, we&apos;ll tell you so.</p>
                    </div>
                    <motion.ol
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {steps.map((s, i) => (
                            <motion.li key={s.title} variants={fadeUp} className="relative">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="e31-display flex h-11 w-11 items-center justify-center rounded-full border border-[var(--e31-ink)] text-lg">
                                        {i + 1}
                                    </span>
                                    {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-[var(--e31-line)] lg:block" />}
                                </div>
                                <h3 className="e31-display mb-2 text-[22px] text-[var(--e31-ink)]">{s.title}</h3>
                                <p className="leading-relaxed text-[var(--e31-ink-soft)]">{s.body}</p>
                            </motion.li>
                        ))}
                    </motion.ol>
                </div>
            </section>

            {/* ── Talk to Karan ── */}
            <section id="talk" className="e31-grain relative scroll-mt-20 overflow-hidden bg-[var(--e31-paper-deep)] py-24 md:py-32">
                <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
                    <div>
                        <SectionLabel>Say hello</SectionLabel>
                        <div className="mb-8 flex items-center gap-5">
                            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-[var(--e31-paper)]">
                                <Image src={karanImage} alt="Karan Grover, 10xGrowth" fill sizes="80px" className="object-cover object-top" />
                            </div>
                            <div>
                                <p className="e31-display text-3xl text-[var(--e31-ink)]">Hi, I&apos;m Karan.</p>
                                <p className="text-sm text-[var(--e31-ink-faint)]">Karan Grover · 10xGrowth</p>
                            </div>
                        </div>
                        <p className="mb-5 text-lg leading-relaxed text-[var(--e31-ink-soft)]">
                            I&apos;m your point of contact for Element 31 at 10xGrowth. Tell me a little about what you&apos;re
                            working on, and I&apos;ll get back to you personally.
                        </p>
                        <p className="mb-10 text-lg leading-relaxed text-[var(--e31-ink-soft)]">
                            Not ready to fill in a form? That&apos;s completely fine. Just drop me a message on WhatsApp.
                        </p>

                        <a
                            href={KARAN_WHATSAPP_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--e31-line)] bg-[var(--e31-paper)] p-5 transition-colors hover:border-[#1fa855]/40"
                        >
                            <span className="flex items-center gap-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1fa855]/10">
                                    <MessageCircle className="h-5 w-5 text-[#1fa855]" />
                                </span>
                                <span>
                                    <span className="e31-mono block text-[10px] uppercase tracking-[0.25em] text-[var(--e31-ink-faint)]">WhatsApp</span>
                                    <span className="e31-display block text-2xl text-[var(--e31-ink)]">{KARAN_WHATSAPP_DISPLAY}</span>
                                </span>
                            </span>
                            <ArrowRight className="h-5 w-5 text-[var(--e31-ink-faint)] transition-transform group-hover:translate-x-1" />
                        </a>
                    </div>

                    <div className="rounded-[28px] border border-[var(--e31-line)] bg-[var(--e31-paper)] p-6 shadow-[0_40px_100px_-60px_rgba(15,27,45,0.5)] md:p-10">
                        {contactMutation.isSuccess ? (
                            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                                <Sparkles className="mb-5 h-8 w-8 text-[var(--e31-brass)]" strokeWidth={1.5} />
                                <p className="e31-display mb-3 text-3xl text-[var(--e31-ink)]">Thank you, that&apos;s with Karan now.</p>
                                <p className="max-w-sm text-[var(--e31-ink-soft)]">
                                    He&apos;ll reach out personally. In the meantime, feel free to message him on WhatsApp.
                                </p>
                            </div>
                        ) : (
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                    <p className="e31-display mb-2 text-2xl text-[var(--e31-ink)]">Tell us a little about you</p>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }: { field: ControllerRenderProps<EnquiryForm, "name"> }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Input placeholder="Your name" autoComplete="name" className={fieldClass} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="role"
                                            render={({ field }: { field: ControllerRenderProps<EnquiryForm, "role"> }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Input placeholder="Your role (optional)" autoComplete="organization-title" className={fieldClass} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <FormField
                                        control={form.control}
                                        name="company"
                                        render={({ field }: { field: ControllerRenderProps<EnquiryForm, "company"> }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input placeholder="Organisation" autoComplete="organization" className={fieldClass} {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <FormField
                                            control={form.control}
                                            name="email"
                                            render={({ field }: { field: ControllerRenderProps<EnquiryForm, "email"> }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Input type="email" placeholder="Work email" autoComplete="email" className={fieldClass} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="phone"
                                            render={({ field }: { field: ControllerRenderProps<EnquiryForm, "phone"> }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Input type="tel" placeholder="Phone / WhatsApp" autoComplete="tel" className={fieldClass} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <FormField
                                        control={form.control}
                                        name="message"
                                        render={({ field }: { field: ControllerRenderProps<EnquiryForm, "message"> }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Anything you'd like Karan to know? A use case, a question, or your current AI spend (all optional)."
                                                        className="min-h-[130px] resize-none rounded-xl border-[var(--e31-line)] bg-white p-4 text-[15px] text-[var(--e31-ink)] placeholder:text-[var(--e31-ink-faint)] focus-visible:ring-1 focus-visible:ring-[var(--e31-brass)] focus-visible:ring-offset-0"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <button
                                        type="submit"
                                        disabled={contactMutation.isPending}
                                        className="group mt-2 flex w-full items-center justify-center gap-3 rounded-full bg-[var(--e31-ink)] py-4 text-[15px] font-medium text-[var(--e31-paper)] transition-opacity hover:opacity-90 disabled:opacity-60"
                                    >
                                        {contactMutation.isPending ? "Sending…" : "Send to Karan"}
                                        {!contactMutation.isPending && (
                                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                        )}
                                    </button>
                                    <p className="text-center text-xs text-[var(--e31-ink-faint)]">
                                        We&apos;ll only use your details to reply to you. No mailing lists.
                                    </p>
                                </form>
                            </Form>
                        )}
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="relative py-24 md:py-28">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
                    <div>
                        <SectionLabel>Good questions</SectionLabel>
                        <h2 className="e31-display text-4xl text-[var(--e31-ink)] md:text-[52px]">Things people usually ask.</h2>
                    </div>
                    <div className="divide-y divide-[var(--e31-line)] border-y border-[var(--e31-line)]">
                        {e31Faqs.map((f) => (
                            <details key={f.q} className="group py-6">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                                    <span className="e31-display text-xl text-[var(--e31-ink)] md:text-[22px]">{f.q}</span>
                                    <Plus className="h-5 w-5 flex-shrink-0 text-[var(--e31-brass-deep)] transition-transform duration-300 group-open:rotate-45" />
                                </summary>
                                <p className="mt-4 max-w-2xl leading-relaxed text-[var(--e31-ink-soft)]">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
