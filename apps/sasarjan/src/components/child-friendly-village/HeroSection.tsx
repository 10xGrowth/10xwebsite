import { ArrowRight, Heart } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
    return (
        <section className="relative bg-[#FEF6EC] pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <div className="inline-flex items-center rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-1 text-sm text-[#B45309] mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-[#F59E0B] mr-2"></span>
                    A SaSarjan Community Initiative
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1F2937] mb-6">
                    Child Friendly <span className="text-[#E8783A]">Village</span>
                </h1>

                <p className="max-w-[800px] text-lg md:text-xl text-gray-600 mb-4">
                    Every child deserves a village that sees them, supports them, and grows with them —
                    from the first breath to the threshold of adulthood.
                </p>
                <p className="max-w-[700px] text-base text-gray-500 mb-10">
                    A co-created initiative to nurture the holistic well-being of children across four
                    stages of life: Infant, Early Childhood, Middle Childhood, and Adolescence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link
                        href="https://wa.me/919820020753?text=I%20am%20interested%20in%20the%20Child%20Friendly%20Village%20initiative"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-8 py-4 text-base font-medium text-white shadow-lg hover:bg-[#1ebe5a] hover:shadow-xl transition-all duration-300"
                    >
                        Join on WhatsApp
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>

                    <Link
                        href="#age-groups"
                        className="inline-flex items-center justify-center rounded-full bg-white border border-gray-200 px-8 py-4 text-base font-medium text-[#1F2937] shadow-sm hover:bg-gray-50 transition-all duration-300"
                    >
                        <Heart className="mr-2 h-5 w-5 text-[#E8783A]" />
                        Explore the Initiative
                    </Link>
                </div>
            </div>

            {/* Decorative background blobs */}
            <div className="absolute top-1/4 left-0 -translate-x-1/2 w-96 h-96 bg-[#F59E0B]/15 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-[#E8783A]/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#52B788]/10 rounded-full blur-3xl -z-10"></div>
        </section>
    );
}
