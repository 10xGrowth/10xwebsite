'use client';

import { useState } from 'react';
import { Truck, MapPin, Construction, TriangleAlert, AlertCircle, EyeOff, LightbulbOff, ChevronDown, ChevronUp } from 'lucide-react';

export default function ChallengesSection() {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const challenges = [
        {
            icon: <Truck className="h-6 w-6 text-amber-600" />,
            title: "Heavy Vehicles on Narrow Roads",
            problem: "Large trucks and buses navigating narrow dirt paths intended for non-motorized transport.",
            impact: "Endangers cyclists and pedestrians, destroys road edges, and causes deep ruts.",
            solution: "Redirect heavy transit to designated wider routes, preferably the outer ring."
        },
        {
            icon: <MapPin className="h-6 w-6 text-amber-600" />,
            title: "Tourist Congestion",
            problem: "High influx of visitors, particularly on weekends, unfamiliar with local road etiquette.",
            impact: "Traffic jams, unsafe passing, and vehicles parking in pathways blocking visibility.",
            solution: "Designated visitor parking at entry points and better signage for speed limits."
        },
        {
            icon: <Construction className="h-6 w-6 text-amber-600" />,
            title: "Construction Blocking Roads",
            problem: "Material dumping and construction machinery taking up significant portions of active roads.",
            impact: "Forces cyclists and pedestrians into moving traffic lanes, creating dangerous choke points.",
            solution: "Strict guidelines for construction sites to clear pathways and provide safe detours."
        },
        {
            icon: <TriangleAlert className="h-6 w-6 text-amber-600" />,
            title: "Unsafe Speed Breakers",
            problem: "Unmarked, overly steep, or poorly designed speed bumps across Auroville.",
            impact: "Causes sudden braking, accidents for two-wheelers at night, and slows emergency vehicles.",
            solution: "Standardized, brightly painted smooth speed bumps with advance warning signs."
        },
        {
            icon: <AlertCircle className="h-6 w-6 text-amber-600" />,
            title: "Potholes Causing Accidents",
            problem: "Severe road degradation, especially during and after moonsoons.",
            impact: "Causes swerving into oncoming traffic and major accidents for two-wheelers.",
            solution: "A rapid community reporting and response system for quick pothole patching."
        },
        {
            icon: <EyeOff className="h-6 w-6 text-amber-600" />,
            title: "Blind Corners",
            problem: "Sharp turns obscured by overgrown vegetation or structures with no visibility.",
            impact: "High risk of head-on collisions between speeding vehicles and cyclists.",
            solution: "Installation of convex mirrors and regular trimming of corner vegetation."
        },
        {
            icon: <LightbulbOff className="h-6 w-6 text-amber-600" />,
            title: "Poor Road Lighting",
            problem: "Lack of visibility on major transit routes during nighttime.",
            impact: "Increases the likelihood of accidents with unseen pedestrians, cyclists, or wildlife.",
            solution: "Strategic placement of low-impact, solar-powered streetlights at critical junctions."
        }
    ];

    return (
        <section id="challenges" className="py-20 bg-[#F5F7F4]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4">Road Safety Challenges</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">Click on the challenges below to understand the problems, their impact, and how we plan to solve them.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {challenges.map((challenge, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-xl shadow-sm border ${expandedIndex === index ? 'border-[#4CAF50]' : 'border-gray-200'} overflow-hidden transition-all duration-300`}
                        >
                            <button
                                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between focus:outline-none"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${expandedIndex === index ? 'bg-amber-50' : 'bg-gray-50'}`}>
                                        {challenge.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-[#1F2937] text-left">{challenge.title}</h3>
                                </div>
                                {expandedIndex === index ? (
                                    <ChevronUp className="h-5 w-5 text-gray-400" />
                                ) : (
                                    <ChevronDown className="h-5 w-5 text-gray-400" />
                                )}
                            </button>

                            <div
                                className={`px-6 pb-6 pt-2 transition-all duration-300 ${expandedIndex === index ? 'block' : 'hidden'}`}
                            >
                                <div className="border-t border-gray-100 pt-4 space-y-4">
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-red-500 mb-1 block">The Problem</span>
                                        <p className="text-gray-700">{challenge.problem}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-1 block">Impact</span>
                                        <p className="text-gray-700">{challenge.impact}</p>
                                    </div>
                                    <div className="bg-[#F5F7F4] p-4 rounded-lg mt-4">
                                        <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32] mb-1 block">Possible Solution</span>
                                        <p className="text-gray-800 font-medium">{challenge.solution}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
