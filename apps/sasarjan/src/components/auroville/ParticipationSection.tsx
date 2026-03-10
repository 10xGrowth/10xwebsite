import { AlertTriangle, Lightbulb, Users, Radio } from 'lucide-react';
import Link from 'next/link';

export default function ParticipationSection() {
    const WHATSAPP_LINK = "https://chat.whatsapp.com/LZrcKRhVYBK2mxAMGy1to5?mode=gi_t";

    const waysToHelp = [
        {
            icon: <AlertTriangle className="h-8 w-8 text-[#4CAF50]" />,
            title: "Report Hazards",
            description: "See a dangerous pothole or a blocked road? Report it immediately to the community."
        },
        {
            icon: <Lightbulb className="h-8 w-8 text-[#4CAF50]" />,
            title: "Share Ideas",
            description: "Have a practical solution for a specific junction? We want to hear your proposals."
        },
        {
            icon: <Users className="h-8 w-8 text-[#4CAF50]" />,
            title: "Volunteer",
            description: "Help with clearing blind corners, painting speed bumps, or managing awareness campaigns."
        },
        {
            icon: <Radio className="h-8 w-8 text-[#4CAF50]" />,
            title: "Spread Awareness",
            description: "Share the initiative with your friends, guests, and local networks to build momentum."
        }
    ];

    return (
        <section id="participation" className="py-20 bg-[#2E7D32] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">How You Can Participate</h2>
                    <p className="text-lg text-[#81C784] max-w-2xl mx-auto">This is a community effort. We need everyone's eyes, ideas, and hands to make Auroville safer.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {waysToHelp.map((item, index) => (
                        <Link
                            href={WHATSAPP_LINK}
                            target="_blank"
                            key={index}
                            className="bg-white/10 border border-white/20 rounded-xl p-8 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
                        >
                            <div className="bg-white/10 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-white/80">{item.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
