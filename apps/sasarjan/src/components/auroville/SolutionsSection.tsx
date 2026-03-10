import { CornerDownRight, SquareParking, Bike, CircleDot, Wrench, Lightbulb, HardHat } from 'lucide-react';

export default function SolutionsSection() {
    const solutions = [
        {
            icon: <CornerDownRight className="h-6 w-6 text-[#2E7D32]" />,
            title: "Redirect Heavy Vehicles",
            description: "Route trucks and buses via Kotakuppam Circle and the outer ring."
        },
        {
            icon: <SquareParking className="h-6 w-6 text-[#2E7D32]" />,
            title: "Visitor Parking Zones",
            description: "Designated parking areas near entry points to reduce internal congestion."
        },
        {
            icon: <Bike className="h-6 w-6 text-[#2E7D32]" />,
            title: "Cycling-Friendly Traffic Calming",
            description: "Smooth, standardized speed bumps that are safe for two-wheelers."
        },
        {
            icon: <CircleDot className="h-6 w-6 text-[#2E7D32]" />,
            title: "Convex Mirrors",
            description: "Installing mirrors at blind corners to improve visibility and prevent collisions."
        },
        {
            icon: <Wrench className="h-6 w-6 text-[#2E7D32]" />,
            title: "Fast Pothole Repair",
            description: "A rapid community system to report and patch dangerous potholes."
        },
        {
            icon: <Lightbulb className="h-6 w-6 text-[#2E7D32]" />,
            title: "Strategic Road Lighting",
            description: "Low-impact, solar-powered lighting at critical and dangerous junctions."
        },
        {
            icon: <HardHat className="h-6 w-6 text-[#2E7D32]" />,
            title: "Construction Management",
            description: "Strict guidelines to keep construction materials off active roadways."
        }
    ];

    return (
        <section id="solutions" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4">Practical Solutions</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">Actionable, community-driven steps we can take immediately to drastically improve road safety.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {solutions.map((solution, index) => (
                        <div key={index} className="bg-white border border-[#81C784]/30 rounded-xl p-6 hover:shadow-lg hover:border-[#4CAF50] transition-all duration-300 group">
                            <div className="bg-[#F5F7F4] w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#81C784]/20 transition-colors">
                                {solution.icon}
                            </div>
                            <h3 className="text-lg font-bold text-[#1F2937] mb-2">{solution.title}</h3>
                            <p className="text-gray-600 text-sm">{solution.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
