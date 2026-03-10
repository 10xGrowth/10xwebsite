import { Bike, Car, HardHat, Users } from 'lucide-react';

export default function WhySection() {
    const reasons = [
        {
            icon: <Bike className="h-8 w-8 text-[#2E7D32]" />,
            title: "Mixed Road Use",
            description: "Our narrow roads are shared by cyclists, pedestrians, scooters, and heavy vehicles, creating dangerous situations daily."
        },
        {
            icon: <Car className="h-8 w-8 text-[#2E7D32]" />,
            title: "Growing Traffic",
            description: "With increasing numbers of residents, visitors, and deliveries, traffic volume has outgrown Auroville's original infrastructure."
        },
        {
            icon: <HardHat className="h-8 w-8 text-[#2E7D32]" />,
            title: "Infrastructure Strain",
            description: "The dirt roads and narrow paths were not built to handle the heavy transit and construction traffic we see today."
        },
        {
            icon: <Users className="h-8 w-8 text-[#2E7D32]" />,
            title: "Need for Community Action",
            description: "We cannot wait for structural changes alone. Immediate community-driven action and awareness are vital to save lives."
        }
    ];

    return (
        <section id="why" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4">Why This Initiative?</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">Understanding the unique challenges of mobility within Auroville is the first step toward creating safer roads for everyone.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {reasons.map((reason, index) => (
                        <div key={index} className="bg-[#F5F7F4] p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center">
                            <div className="bg-[#81C784]/20 p-4 rounded-full mb-6">
                                {reason.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[#1F2937] mb-3">{reason.title}</h3>
                            <p className="text-gray-600">{reason.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
