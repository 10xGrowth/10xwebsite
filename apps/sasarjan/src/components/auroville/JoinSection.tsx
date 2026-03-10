import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function JoinSection() {
    const WHATSAPP_LINK = "https://chat.whatsapp.com/LZrcKRhVYBK2mxAMGy1to5?mode=gi_t";

    return (
        <section id="join" className="py-24 bg-[#F5F7F4]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="bg-[#2E7D32] rounded-3xl p-8 md:p-16 text-center shadow-xl relative overflow-hidden">
                    {/* Decorative background circles */}
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#4CAF50]/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#81C784]/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                        <div className="bg-white/10 p-4 rounded-full mb-6">
                            <MessageCircle className="h-10 w-10 text-white" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Be Part of Making Auroville Safer
                        </h2>

                        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl">
                            Join residents, volunteers and well‑wishers working together to improve road safety, report hazards, and implement practical solutions.
                        </p>

                        <Link
                            href={WHATSAPP_LINK}
                            target="_blank"
                            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-bold text-[#2E7D32] shadow-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300"
                        >
                            Join WhatsApp Community
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>

                        <p className="text-white/70 text-sm mt-6">
                            Open to all who want to contribute positively to Auroville's mobility challenges.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
