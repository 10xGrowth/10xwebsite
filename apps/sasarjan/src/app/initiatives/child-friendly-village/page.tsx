import type { Metadata } from 'next';
import HeroSection from '@/components/child-friendly-village/HeroSection';
import VisionSection from '@/components/child-friendly-village/VisionSection';
import AgeGroupsSection from '@/components/child-friendly-village/AgeGroupsSection';
import HowToParticipateSection from '@/components/child-friendly-village/HowToParticipateSection';
import ConnectSection from '@/components/child-friendly-village/ConnectSection';
import { MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Child Friendly Village | SaSarjan Initiative',
    description:
        'A community co-creation initiative to nurture the holistic well-being of every child — from infancy through adolescence — through collaborative action across health, education, safety, and opportunity.',
    alternates: {
        canonical: '/initiatives/child-friendly-village',
    },
    openGraph: {
        url: '/initiatives/child-friendly-village',
        title: 'Child Friendly Village | SaSarjan Initiative',
        description:
            'Join SaSarjan\'s Child Friendly Village initiative — a co-created commitment to ensure every child can be born safely, grow up healthy, learn joyfully, and step into adulthood with dignity.',
        type: 'article',
    },
};

export default function ChildFriendlyVillagePage() {
    return (
        <div className="min-h-screen bg-[#FEF6EC] font-sans scroll-smooth pt-20">
            <main>
                <HeroSection />
                <VisionSection />
                <AgeGroupsSection />
                <HowToParticipateSection />
                <ConnectSection />
            </main>

            {/* Floating WhatsApp CTA */}
            <a
                href="https://wa.me/919820020753?text=I%20am%20interested%20in%20the%20Child%20Friendly%20Village%20initiative"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl hover:bg-[#1ebe5a] hover:scale-105 transition-all duration-300"
                aria-label="Connect on WhatsApp"
            >
                <MessageCircle className="h-6 w-6" />
                <span className="hidden sm:inline text-sm font-semibold">Connect on WhatsApp</span>
            </a>
        </div>
    );
}
