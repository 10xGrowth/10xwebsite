import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, Users, BarChart } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function WhatsappGrowthEngine() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <SEO
                title="WhatsApp Growth Engine | 10xGrowth"
                description="Turn WhatsApp into a high-conversion growth channel with automated, personalized customer journeys. Drive engagement, retention, and revenue."
                url="https://10xgrowth.com/services/whatsapp-growth-engine"
            />
            <Navigation />

            <motion.section
                className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display text-[#25D366]">WhatsApp <span className="text-foreground">Growth Engine</span></h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Unlock the power of direct communication. Engage, Support, and Sell on the world's most popular messaging app.
                    </p>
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
                    <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full h-14 px-8 text-lg">
                        Start Your Campaign
                    </Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}
