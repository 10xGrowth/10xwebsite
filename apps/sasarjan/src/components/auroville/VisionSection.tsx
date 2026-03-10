import { Leaf } from 'lucide-react';

export default function VisionSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
                    <Leaf className="h-12 w-12 text-[#4CAF50] mb-8" />

                    <blockquote className="text-2xl md:text-4xl font-medium text-[#1F2937] leading-tight mb-8">
                        "Auroville can become a global example of safe, peaceful mobility where cyclists, pedestrians, residents and visitors move in harmony."
                    </blockquote>

                    <div className="w-16 h-1 bg-[#81C784] rounded-full"></div>
                </div>
            </div>
        </section>
    );
}
