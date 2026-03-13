import type { Metadata } from "next";
import HeroSection from '@/components/auroville/HeroSection';
import WhySection from '@/components/auroville/WhySection';
import ChallengesSection from '@/components/auroville/ChallengesSection';
import SolutionsSection from '@/components/auroville/SolutionsSection';
import ParticipationSection from '@/components/auroville/ParticipationSection';
import FutureMapSection from '@/components/auroville/FutureMapSection';
import JoinSection from '@/components/auroville/JoinSection';
import VisionSection from '@/components/auroville/VisionSection';
import FooterSection from '@/components/auroville/FooterSection';
import { ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
    title: "Accident Free Auroville | Community Road Safety Initiative",
    description: 'A community-driven initiative by SaSarjan to make Auroville roads safer for cyclists, pedestrians, residents and visitors through practical solutions and collaborative action.',
    alternates: {
        canonical: '/initiatives/accident-free-auroville',
    },
    openGraph: {
        url: '/initiatives/accident-free-auroville',
        title: "Accident Free Auroville | Community Road Safety Initiative",
        description: 'A community-driven initiative to make Auroville roads safer through practical solutions, awareness, and collaborative action.',
        type: "article",
    },
};

export default function AccidentFreeAurovillePage() {
    return (
        <div className="min-h-screen bg-[#F5F7F4] font-sans scroll-smooth pt-20">
            <main>
                <HeroSection />
                <WhySection />
                <ChallengesSection />
                <SolutionsSection />
                <ParticipationSection />
                <FutureMapSection />
                <JoinSection />
                <VisionSection />
            </main>
            <FooterSection />

            {/* Floating CTA for Mobile */}
            <div className="fixed bottom-6 right-6 z-50 md:hidden">
                <a
                    href="https://chat.whatsapp.com/LZrcKRhVYBK2mxAMGy1to5?mode=gi_t"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-xl hover:bg-[#1b4b1e] hover:scale-110 transition-transform"
                    aria-label="Join WhatsApp Community"
                >
                    <ShieldAlert className="w-6 h-6" />
                </a>
            </div>
        </div>
    );
}
