export default function HowToParticipateSection() {
    const roles = [
        {
            emoji: '👨‍👩‍👧',
            who: 'Parents & Families',
            how: 'Share your experience, participate in parenting circles, support your child\'s school, and help map gaps in your village.',
        },
        {
            emoji: '🏫',
            who: 'Teachers & Educators',
            how: 'Co-create child-friendly curricula, identify at-risk children early, and connect with the wider resource network.',
        },
        {
            emoji: '🩺',
            who: 'Health & ASHA Workers',
            how: 'Track development milestones, report health data, and connect families with government schemes and community resources.',
        },
        {
            emoji: '🏛️',
            who: 'Panchayat Members',
            how: 'Champion child-friendly policies, allocate budgets for play areas and libraries, and hold systems accountable.',
        },
        {
            emoji: '🎓',
            who: 'Students & Youth',
            how: 'Mentor younger children, run awareness drives, and bring fresh energy and ideas to community problem-solving.',
        },
        {
            emoji: '🌐',
            who: 'NGOs & Organisations',
            how: 'Pool resources, co-design interventions, share evidence, and scale what works across communities.',
        },
        {
            emoji: '💼',
            who: 'Professionals & Donors',
            how: 'Contribute time, skills, or resources to specific programs — from scholarships to infrastructure to training.',
        },
        {
            emoji: '🧑‍💻',
            who: 'Technologists',
            how: 'Build tools for tracking, reporting, and communicating — making the initiative more measurable and scalable.',
        },
    ];

    const steps = [
        { step: '01', title: 'Connect', desc: 'Reach out via WhatsApp and introduce yourself and your village or organisation.' },
        { step: '02', title: 'Map', desc: 'Help us map the current state of your village across the four childhood stages.' },
        { step: '03', title: 'Commit', desc: 'Choose one focus area and one concrete action you can take in the next 30 days.' },
        { step: '04', title: 'Grow', desc: 'Share what you learn, bring in more collaborators, and build a local child-friendly team.' },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4">
                        How You Can Participate
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        This initiative belongs to everyone who cares about children. There is a role for every kind of contributor.
                    </p>
                </div>

                {/* Who can join */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto mb-16">
                    {roles.map((role) => (
                        <div
                            key={role.who}
                            className="bg-[#FEF6EC] border border-[#F59E0B]/20 rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
                        >
                            <div className="text-3xl mb-3">{role.emoji}</div>
                            <h3 className="text-sm font-bold text-[#1F2937] mb-2">{role.who}</h3>
                            <p className="text-xs text-gray-600 leading-relaxed">{role.how}</p>
                        </div>
                    ))}
                </div>

                {/* How to get started */}
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-xl font-bold text-[#1F2937] text-center mb-8">Getting Started — 4 Simple Steps</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {steps.map((s) => (
                            <div key={s.step} className="text-center">
                                <div className="w-12 h-12 rounded-full bg-[#E8783A] text-white flex items-center justify-center text-lg font-bold mx-auto mb-3">
                                    {s.step}
                                </div>
                                <h4 className="font-bold text-[#1F2937] mb-1">{s.title}</h4>
                                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
