export default function VisionSection() {
    const pillars = [
        {
            emoji: '🌱',
            title: 'Rooted in Community',
            desc: 'Change begins locally. Every parent, teacher, health worker, and neighbour is a co-creator of a child-friendly environment.',
        },
        {
            emoji: '🤝',
            title: 'Collaborative Action',
            desc: 'We bring together families, schools, panchayats, NGOs, and healthcare providers to act as one unified ecosystem.',
        },
        {
            emoji: '📊',
            title: 'Evidence-Informed',
            desc: 'Decisions are guided by on-ground data, developmental science, and lived community experience — not assumptions.',
        },
        {
            emoji: '♻️',
            title: 'Sustainable by Design',
            desc: 'Solutions are built to be maintained by the community itself — financially, socially, and operationally.',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-5">
                        What is a Child Friendly Village?
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                        A <strong>Child Friendly Village</strong> is not a government scheme — it is a living commitment
                        made by a community to its youngest members. It is a place where a child can be born safely,
                        grow up healthy, learn joyfully, and step into adulthood with dignity, skills, and hope.
                    </p>
                    <p className="text-base text-gray-500 leading-relaxed">
                        Across India and the world, millions of children face preventable suffering — malnutrition,
                        poor education, lack of healthcare, unsafe environments, and invisible mental health crises.
                        The Child Friendly Village initiative by SaSarjan is a call to action for communities to
                        audit, improve, and celebrate what they offer their children — across every stage of life.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="bg-[#FEF6EC] border border-[#F59E0B]/20 rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300"
                        >
                            <div className="text-4xl mb-3">{pillar.emoji}</div>
                            <h3 className="text-base font-bold text-[#1F2937] mb-2">{pillar.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{pillar.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
