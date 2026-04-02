'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { MessageCircle, Send, Users, BarChart } from "lucide-react";

export default function WhatsappGrowthEngine() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <Navigation />

            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-[50vh] flex items-center justify-center overflow-hidden pt-20"
            >
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=2074&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/90 to-slate-900/80 z-10" />

                <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">WhatsApp Growth Engine</h1>
                    <p className="text-xl md:text-2xl font-light opacity-90">Unlock the power of direct communication on the world's most popular messaging app.</p>
                </div>
            </motion.section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Why WhatsApp Marketing?</h2>
                        <ul className="space-y-4">
                            <li className="flex gap-4 items-center p-4 bg-white shadow-sm border rounded-xl">
                                <MessageCircle className="text-[#25D366]" />
                                <span>98% Open Rates - Unmatched engagement compared to email.</span>
                            </li>
                            <li className="flex gap-4 items-center p-4 bg-white shadow-sm border rounded-xl">
                                <Send className="text-[#25D366]" />
                                <span>Instant Delivery & Responses - Real-time customer connection.</span>
                            </li>
                            <li className="flex gap-4 items-center p-4 bg-white shadow-sm border rounded-xl">
                                <BarChart className="text-[#25D366]" />
                                <span>High Conversion - Personalized automated flows drive sales.</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=2074&auto=format&fit=crop"
                            alt="WhatsApp Marketing"
                            className="rounded-3xl shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-500"
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-[#25D366]/5">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold mb-8">Ready to Automate Your Growth?</h2>
                    <p className="mb-8 text-lg">
                        From abandoned cart recovery to automated customer support, we build the flows that drive revenue.
                    </p>
                    <Button
                        asChild
                        className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full h-14 px-8 text-lg"
                    >
                        <Link href="/#contact">
                            Start Your Campaign
                        </Link>
                    </Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}
