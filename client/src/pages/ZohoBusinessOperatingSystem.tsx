import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Shield, Smile, DollarSign, Layout } from "lucide-react";
import zoho1 from "@/assets/zoho1.png";
import { SEO } from "@/components/SEO";

export default function ZohoBusinessOperatingSystem() {
    return (
        <div className="min-h-screen bg-white">
            <SEO
                title="Zoho Business Operating System | 10xGrowth"
                description="Unify your business on Zoho — CRM, operations, and analytics in one integrated growth platform. 10xGrowth's certified Zoho implementation experts."
                url="https://10xgrowth.com/services/zoho-business-operating-system"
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
                        backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/90 to-transparent z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Zoho Business Operating System</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">Take Your Business to the Next Level with Zoho</p>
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
                        <h2 className="text-3xl font-display font-bold mb-6 text-foreground">Your Entire Business Operating System on Cloud/Mobile</h2>
                        <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold mb-6">
                            Zoho Authorized Partner
                        </div>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            Welcome to 10xGrowth, your trusted <strong>Zoho Authorized Partner</strong>. We specialize in transforming businesses with tailored Zoho solutions to:
                        </p>
                        <ul className="space-y-2 mb-6 text-muted-foreground">
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Optimize operations</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Enhance productivity</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Drive sustainable growth</li>
                        </ul>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Discover how we empower your business to achieve new heights with <strong>55+ integrated applications</strong>.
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
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
                            alt="Zoho Dashboard"
                            className="rounded-2xl shadow-2xl"
                        />
                    </motion.div>
                </div>
            </section>

            {/* What is Zoho */}
            <section className="py-20 bg-[#FFF4E6] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-display font-bold mb-8">What is Zoho?</h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                        Zoho is a comprehensive suite of online productivity tools and SaaS applications designed to help businesses manage their operations smoothly and efficiently. From CRM to HR, Zoho offers a wide range of solutions.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {[
                            { title: "Streamline Workflows", icon: Layout },
                            { title: "Improve Collaboration", icon: Smile },
                            { title: "Enhance Productivity", icon: CheckCircle2 }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center"
                            >
                                <div className="w-12 h-12 bg-[#FF6B35]/10 rounded-full flex items-center justify-center text-[#FF6B35] mb-4">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="font-bold text-lg">{item.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Zoho - Alternating Blocks */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
                {/* Block 1 */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 order-2 md:order-1">
                        <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop" alt="Comprehensive coverage" className="rounded-2xl shadow-xl w-full h-[400px] object-cover" />
                    </div>
                    <div className="flex-1 order-1 md:order-2">
                        <h3 className="text-2xl font-bold mb-4">Comprehensive Coverage</h3>
                        <p className="text-muted-foreground text-lg">Whether you need to manage customer relationships, handle finances, streamline HR processes, or boost your marketing efforts, <strong>Zoho has a tool for you</strong>.</p>
                    </div>
                </div>

                {/* Block 2 */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-4">User-Friendly Interface</h3>
                        <p className="text-muted-foreground text-lg">Intuitive design that reduces learning curves and increases adoption rates across teams. Your team can start being productive from day one.</p>
                    </div>
                    <div className="flex-1">
                        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop" alt="User friendly" className="rounded-2xl shadow-lg w-full" />
                    </div>
                </div>

                {/* Block 3 */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 order-2 md:order-1">
                        <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop" alt="Affordable" className="rounded-2xl shadow-lg w-full" />
                    </div>
                    <div className="flex-1 order-1 md:order-2">
                        <h3 className="text-2xl font-bold mb-4">Affordability & Scaling</h3>
                        <p className="text-muted-foreground text-lg">Enterprise-grade features at reasonable pricing. Pay for what you need, scale as you grow.</p>
                    </div>
                </div>
            </section>

            {/* Core Services */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">Our Core Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Zoho Setup and Implementation", desc: "Smooth setup tailored to your needs. We handle the technical details.", icon: Layout, color: "text-blue-500", bg: "bg-blue-50" },
                            { title: "Training and Support", desc: "Comprehensive training to ensure your team uses Zoho effectively.", icon: Smile, color: "text-green-500", bg: "bg-green-50" },
                            { title: "Custom Solutions", desc: "We customize Zoho apps to fit your unique business workflows.", icon: CheckCircle2, color: "text-orange-500", bg: "bg-orange-50" },
                            { title: "Expert Consulting", desc: "Strategic advice to optimize workflows and maximize ROI.", icon: Shield, color: "text-purple-500", bg: "bg-purple-50" }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white p-8 rounded-2xl shadow-md border border-gray-100"
                            >
                                <div className={`w-14 h-14 ${service.bg} rounded-xl flex items-center justify-center ${service.color} mb-6`}>
                                    <service.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                <p className="text-muted-foreground">{service.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Zoho One Showcase */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold mb-2">Zoho One</h2>
                                <p className="text-xl opacity-90 mb-6">The Operating System for Business</p>
                                <p className="mb-8 opacity-80 leading-relaxed">
                                    Access to a variety of business applications from a single control panel.
                                    55+ Applications. One Platform. Unlimited Possibility.
                                </p>
                                <Button className="bg-white text-blue-600 hover:bg-gray-100 border-none">
                                    Explore Zoho One <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                            <div className="hidden md:block">
                                <img src={zoho1} alt="Zoho One Showcase" className="w-full h-[300px] object-contain rounded-2xl shadow-lg brightness-110" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative text-center text-white overflow-hidden bg-gradient-to-r from-blue-600 to-orange-500">
                <div className="relative z-20 max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Ready to Transform Your Business with Zoho?</h2>
                    <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
                        Let's schedule a call to understand your needs and design the perfect Zoho solution for your organization.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button
                            className="h-16 px-10 rounded-full text-lg bg-white text-orange-600 hover:bg-gray-100 shadow-xl hover:scale-105 transition-all"
                        >
                            Schedule a Call Now
                        </Button>
                    </div>
                    <p className="mt-8 opacity-70">Email: hello@10xgrowth.com | WhatsApp: +91 98200 20753</p>
                </div>
            </section>

            <Footer />
        </div>
    );
}