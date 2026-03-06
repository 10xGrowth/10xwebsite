import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import davidImage from "@/assets/david.jpeg";
import davidInnovationVideo from "@/assets/David-Innovation.mp4";
import davidLeadershipVideo from "@/assets/David-Leadership.mp4";
import davidStrategyVideo from "@/assets/David-Strategy.mp4";
import davidHigherEducationVideo from "@/assets/David-Higher-Education.mp4";

export default function DavidWittenberg() {
    const observerRef = useRef<IntersectionObserver | null>(null);

    const initializeObserver = () => {
        if (!observerRef.current) {
            observerRef.current = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const video = entry.target as HTMLVideoElement;
                            if (video.dataset.src) {
                                video.src = video.dataset.src;
                                video.removeAttribute('data-src');
                                video.load(); // necessary to initialize with new src
                            }
                            observerRef.current?.unobserve(video);
                        }
                    });
                },
                { rootMargin: "200px 0px" } // Pre-load 200px before scroll
            );
        }
        return observerRef.current;
    };

    useEffect(() => {
        return () => {
            if (observerRef.current) observerRef.current.disconnect();
        };
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const services = [
        {
            title: "Innovation",
            video: davidInnovationVideo,
            description: "Deep expertise in Design Thinking as a structured, execution-oriented innovation system."
        },
        {
            title: "Leadership",
            video: davidLeadershipVideo,
            description: "Over 50 years of cross-industry experience working closely with founders, CXOs, and leadership teams."
        },
        {
            title: "Strategy",
            video: davidStrategyVideo,
            description: "Engaged by top organizations for strategic initiatives and management development programs."
        },
        {
            title: "Higher Education",
            video: davidHigherEducationVideo,
            description: "Served as Professor of Entrepreneurial Innovation at a leading university in Mumbai."
        }
    ];

    const currentUrl = "https://10xgrowth.com/David-Wittenberg";
    const seoTitle = "Prof. David Wittenberg | Innovation & growth Strategy at 10xGrowth";
    const profileDescription = "Meet Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth. Globally respected thought leader with 50+ years of experience in Design Thinking, Strategy, and Scaling Organizations.";

    return (
        <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--green-growth))/20]">
            <Helmet>
                <title>{seoTitle}</title>
                <meta name="description" content={profileDescription} />

                {/* OpenGraph Tags */}
                <meta property="og:title" content={seoTitle} />
                <meta property="og:description" content={profileDescription} />
                <meta property="og:image" content={`https://10xgrowth.com${davidImage}`} />
                <meta property="og:url" content={currentUrl} />
                <meta property="og:type" content="profile" />

                {/* Twitter Tags (optional but recommended) */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={seoTitle} />
                <meta name="twitter:description" content={profileDescription} />
                <meta name="twitter:image" content={`https://10xgrowth.com${davidImage}`} />
            </Helmet>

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
                    <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] bg-[hsl(var(--green-growth))/10] rounded-full blur-[100px]" />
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
                                <img
                                    src={davidImage}
                                    alt="Prof. David Wittenberg"
                                    className="w-full h-full object-cover"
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
                                Prof. <span className="text-[hsl(var(--orange-action))]">David Wittenberg</span>
                            </h1>
                            <p className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-8">
                                Chief Innovation Officer
                            </p>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Prof. David Wittenberg heads our Innovation Division at 10xGrowth as Chief Innovation Officer. He is a globally respected management and innovation thought leader with over 50 years of cross-industry experience, working closely with founders, CXOs, and leadership teams on innovation-led growth.
                                </p>
                                <p>
                                    David brings deep expertise in Design Thinking as a structured, execution-oriented innovation system—particularly effective for strengthening large IT services organizations, converting research and AI investments into market-ready offerings, and building differentiated solutions for global clients. His work also spans strategy, leadership development, and entrepreneurship. Organizations such as Reliance Industries, Tata Sons, Aditya Birla Group, Accenture, Nestlé, SAP, Bharat Forge, Marico, Garware, Acuiti Labs and Shaadi.com have engaged him for strategic initiatives, management development programs, and executive coaching.
                                </p>
                                <p>
                                    He began his career in the US across marketing leadership, strategy consulting, and innovation roles. After moving to India 18 years ago, he ran an innovation consultancy in Delhi and later served as Professor of Entrepreneurial Innovation at a leading university in Mumbai, where he is currently based. After superannuating in 2025, he joined 10xGrowth in Jan 2026 to work closely with organizations scaling globally and investing deeply in future capabilities.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Services Section */}
            <section className="py-20 bg-slate-50 relative z-10 w-full overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(var(--blue-tech))] opacity-[0.03] skew-x-[-12deg]" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Areas of <span className="text-[hsl(var(--orange-action))]">Expertise</span></h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--blue-tech))] mx-auto rounded-full" />
                    </div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto"
                    >
                        {services.map((service, index) => (
                            <motion.div key={index} variants={item} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-2xl hover:border-[hsl(var(--orange-action))/30] transition-all duration-300">
                                <div className="relative aspect-[9/16] sm:aspect-[3/4] object-contain w-full overflow-hidden bg-slate-900 flex justify-center items-center">
                                    <video
                                        ref={(el) => {
                                            if (el && !el.src && el.dataset.src) {
                                                const observer = initializeObserver();
                                                observer.observe(el);
                                            }
                                        }}
                                        data-src={service.video}
                                        poster={davidImage}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                                        playsInline
                                        controls
                                        preload="none"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
                                </div>
                                <div className="p-8 pb-10 flex-grow bg-white z-10">
                                    <h3 className="text-3xl font-display font-bold text-slate-900 mb-2 tracking-wide group-hover:text-[hsl(var(--orange-action))] transition-colors">{service.title}</h3>
                                    <div className="w-12 h-1 bg-[hsl(var(--orange-action))] group-hover:w-24 transition-all duration-500 mb-6" />
                                    <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
