import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Leaf, Zap, Target, Network, Layers, Lightbulb } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function GrowthOperatingSystem() {
    return (
        <div className="min-h-screen bg-white">
            <SEO
                title="Growth Operating System | 10xGrowth"
                description="A structured system to architect predictable, scalable growth across your entire organization. Strategy, execution, and measurement in one framework."
                url="https://10xgrowth.com/services/growth-operating-system"
            />
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[40vh] flex items-center justify-center overflow-hidden"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(45,95,63,0.8)] to-transparent z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Growth Operating System</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">Partner Architecture and Capability Building</p>
                </div>
            </motion.section>

            {/* Introduction Section */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl font-display font-bold mb-6 text-foreground">Deep Thinking. Quality Execution. Sustainable Scale.</h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            <strong>You don't need more advice. You need a thinking partner who helps you
                                grow—calmly, decisively, and consistently.</strong>
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            We work with ambitious entrepreneurs and CXOs to <strong>architect growth</strong>,
                            <strong>build leadership capability</strong>, and <strong>execute with precision</strong>—across
                            today's challenges and tomorrow's opportunities.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
                            alt="Strategic business consultation"
                            className="rounded-2xl shadow-2xl"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Why Growth Partnering */}
            <section className="py-20 bg-[#F1F8F4]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-display font-bold mb-8">Why Growth Partnering (Not Consulting)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="text-left bg-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-xl font-bold mb-4 text-red-500">Consulting</h3>
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-400" />Transactional</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-400" />Delivers Frameworks</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-400" />Temporary Fixes</li>
                            </ul>
                        </div>
                        <div className="text-left bg-white p-8 rounded-2xl shadow-lg border-2 border-[hsl(var(--green-growth))] relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[hsl(var(--green-growth))]" />
                            <h3 className="text-xl font-bold mb-4 text-[hsl(var(--green-growth))]">Growth Partnering</h3>
                            <p className="mb-4 font-medium">Co-create outcomes.</p>
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[hsl(var(--green-growth))]" /> Strategic Clarity</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[hsl(var(--green-growth))]" /> Execution Discipline</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[hsl(var(--green-growth))]" /> Leadership Capacity</li>
                            </ul>
                        </div>
                    </div>
                    <p className="mt-8 text-lg font-medium text-foreground">
                        So growth does not depend on a few individuals—but becomes an <strong>organizational capability</strong>.
                    </p>
                </div>
            </section>

            {/* 5 Pillars */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
                    Our Growth Architecture Covers the Full Reality of Business
                </h2>

                <div className="space-y-24">
                    {/* Pillar 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row gap-12 items-center"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-6xl font-bold text-gray-100">01</span>
                                <Leaf className="w-12 h-12 text-[hsl(var(--green-growth))]" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Growth on Existing Challenges</h3>
                            <p className="text-muted-foreground mb-6">When operations, cash flow, people, or alignment are under strain.</p>
                            <ul className="space-y-3 mb-8">
                                {["Diagnose root causes, not symptoms", "Prioritize what truly moves the needle", "Stabilize performance"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[hsl(var(--green-growth))]" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                Outcome: Order, focus, and momentum.
                            </span>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop" alt="Solving challenges" className="rounded-2xl shadow-xl w-full" />
                        </div>
                    </motion.div>

                    {/* Pillar 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row-reverse gap-12 items-center"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-6xl font-bold text-gray-100">02</span>
                                <Target className="w-12 h-12 text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Growth on Anticipated Failures</h3>
                            {/* Content */}
                            <p className="text-muted-foreground mb-6">Smart leaders plan for breakdowns before they happen.</p>
                            <ul className="space-y-3 mb-8">
                                {["Identify future stress points", "Design buffers and options", "Turn possible failures into learning"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-blue-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                Outcome: Fewer surprises. Faster recovery.
                            </span>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop" alt="Anticipated failures" className="rounded-2xl shadow-xl w-full" />
                        </div>
                    </motion.div>

                    {/* Pillar 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row gap-12 items-center"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-6xl font-bold text-gray-100">03</span>
                                <Layers className="w-12 h-12 text-red-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Growth Through Backlog Clearance</h3>
                            <p className="text-muted-foreground mb-6">Many organizations are stuck not because of lack of ideas—but unresolved backlogs.</p>
                            <ul className="space-y-3 mb-8">
                                {["Strategic indecision", "Process bottlenecks", "Product, tech, and hiring backlogs"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-red-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="inline-block px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                                Outcome: Energy is released. Execution speed improves.
                            </span>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=800&auto=format&fit=crop" alt="Backlog clearance" className="rounded-2xl shadow-xl w-full" />
                        </div>
                    </motion.div>

                    {/* Pillar 4 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row-reverse gap-12 items-center"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-6xl font-bold text-gray-100">04</span>
                                <Lightbulb className="w-12 h-12 text-yellow-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Growth Through Future Innovations</h3>
                            <p className="text-muted-foreground mb-6">Innovation is not a department—it is a rhythm.</p>
                            <ul className="space-y-3 mb-8">
                                {["Structured exploration of new models", "Validation before heavy investment", "Integration with core business"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                                Outcome: Practical, timely, and scalable innovation.
                            </span>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop" alt="Innovation" className="rounded-2xl shadow-xl w-full h-[400px] object-cover" />
                        </div>
                    </motion.div>

                    {/* Pillar 5 */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row gap-12 items-center"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-6xl font-bold text-gray-100">05</span>
                                <Network className="w-12 h-12 text-blue-600" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Growth Across New Geographies & Integration</h3>
                            <p className="text-muted-foreground mb-6">Expansion fails when it's rushed—or isolated.</p>
                            <ul className="space-y-3 mb-8">
                                {["Entering new markets thoughtfully", "Forward and backward integration", "Partner ecosystems, not just expansion"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                Outcome: Expansion that strengthens the core.
                            </span>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?q=80&w=800&auto=format&fit=crop" alt="Global application" className="rounded-2xl shadow-xl w-full" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative flex items-center justify-center text-center text-white overflow-hidden">
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-green-900/80 z-10" />

                <div className="relative z-20 max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Let's Partner for the Next Phase of Growth</h2>
                    <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
                        If you are ready to grow without chaos, build leaders not dependence, and convert ambition into sustained results.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="h-16 px-10 rounded-full text-lg bg-[#FF6B35] hover:bg-[#FF5722] shadow-xl hover:scale-105 transition-all"
                        >
                            Schedule a Consultation
                        </Button>
                    </div>
                    <p className="mt-8 opacity-70">Response within 24 hours | +91 98200 20753</p>
                </div>
            </section>

            <Footer />
        </div>
    );
}
