import { ArrowRight, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
    return (
        <section className="relative bg-[#F5F7F4] pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <div className="inline-flex items-center rounded-full border border-[#81C784]/30 bg-[#81C784]/10 px-3 py-1 text-sm text-[#2E7D32] mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-[#4CAF50] mr-2"></span>
                    Phase 1: Awareness & Action
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1F2937] mb-6">
                    Accident Free <span className="text-[#2E7D32]">Auroville</span>
                </h1>

                <p className="max-w-[800px] text-lg md:text-xl text-gray-600 mb-10">
                    A community initiative to make Auroville roads safer for cyclists, pedestrians, residents and visitors.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link
                        href="https://chat.whatsapp.com/LZrcKRhVYBK2mxAMGy1to5?mode=gi_t"
                        target="_blank"
                        className="inline-flex items-center justify-center rounded-full bg-[#2E7D32] px-8 py-4 text-base font-medium text-white shadow-lg hover:bg-[#1b4b1e] hover:shadow-xl transition-all duration-300"
                    >
                        Join WhatsApp Community
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>

                    <Link
                        href="#challenges"
                        className="inline-flex items-center justify-center rounded-full bg-white border border-gray-200 px-8 py-4 text-base font-medium text-[#1F2937] shadow-sm hover:bg-gray-50 transition-all duration-300"
                    >
                        <ShieldAlert className="mr-2 h-5 w-5 text-[#4CAF50]" />
                        View Road Safety Issues
                    </Link>
                </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-1/4 left-0 -translate-x-1/2 w-96 h-96 bg-[#81C784]/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-[#4CAF50]/10 rounded-full blur-3xl -z-10"></div>
        </section>
    );
}
