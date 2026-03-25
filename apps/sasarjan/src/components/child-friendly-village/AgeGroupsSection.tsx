'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ageGroups = [
    {
        id: 'infant',
        label: 'Infant',
        range: 'Pre-Birth to 3 Years',
        color: '#60A5FA',
        bg: '#EFF6FF',
        border: '#BFDBFE',
        emoji: '🍼',
        intro:
            'The first 1,000 days of life — from conception to a child\'s second birthday — are the most critical window for physical and neurological development. What happens in this phase shapes health and learning capacity for a lifetime.',
        areas: [
            {
                title: 'Parenting Education',
                detail:
                    'First-time parents often receive little guidance on responsive caregiving, breastfeeding, early stimulation, and emotional bonding. Programs that build parenting skills in this window have lifelong dividends.',
            },
            {
                title: 'Healthcare Accessibility',
                detail:
                    'Distance to health centres, lack of female health workers, and poor last-mile connectivity mean many infants never receive timely postnatal care. Community-level health infrastructure is critical.',
            },
            {
                title: 'Sanitation and Hygiene',
                detail:
                    'Preventable infections due to open defecation, unsafe water, and poor hand hygiene account for a large share of infant illness and mortality. WASH interventions save lives.',
            },
            {
                title: 'Maternal Health',
                detail:
                    'A healthy infant begins with a healthy mother. Anaemia, under-nutrition, lack of antenatal care, and unsafe delivery practices put both mother and child at serious risk.',
            },
            {
                title: 'Vaccination Coverage',
                detail:
                    'Immunisation gaps due to vaccine hesitancy, poor scheduling, and supply chain issues leave communities vulnerable to preventable diseases like polio, measles, and diphtheria.',
            },
            {
                title: 'Malnutrition and Food Insecurity',
                detail:
                    'Stunting and wasting in the first three years are irreversible if left unaddressed. Ensuring access to diverse, nutritious food and complementary feeding guidance is essential.',
            },
        ],
    },
    {
        id: 'early-childhood',
        label: 'Early Childhood',
        range: '3 to 6 Years',
        color: '#34D399',
        bg: '#ECFDF5',
        border: '#A7F3D0',
        emoji: '🧩',
        intro:
            'Early childhood is the age of wonder — when language, social skills, curiosity, and emotional intelligence form their foundations. Quality stimulation and safety at this stage are not luxuries; they are developmental necessities.',
        areas: [
            {
                title: 'Early Education Access',
                detail:
                    'Anganwadis and preschools are often overcrowded, understaffed, or absent. Early learning environments with trained caregivers can dramatically improve school readiness.',
            },
            {
                title: 'Nutritional Deficiencies',
                detail:
                    'Iron, zinc, iodine, and vitamin A deficiencies affect cognitive development. Micro-nutrient supplementation and dietary diversity programs are low-cost, high-impact interventions.',
            },
            {
                title: 'Healthcare Services',
                detail:
                    'Growth monitoring, dental health, vision screening, and management of common illnesses like diarrhoea and respiratory infections need to be community-accessible and affordable.',
            },
            {
                title: 'Safe Play Areas',
                detail:
                    'Play is the primary vehicle of early learning. Most villages lack safe, age-appropriate spaces for children to explore, move, and interact with peers without risk of traffic or injury.',
            },
            {
                title: 'Parental Awareness and Involvement',
                detail:
                    'Many parents underestimate the power of reading aloud, storytelling, and play-based learning. Engaging parents as active co-educators at home is one of the highest-leverage interventions.',
            },
            {
                title: 'Developmental Milestone Monitoring',
                detail:
                    'Delays in speech, motor, or cognitive milestones often go undetected until school age. Early screening and referral systems enable timely support and intervention.',
            },
            {
                title: 'Immunization Coverage',
                detail:
                    'Booster doses and newer vaccines like HPV and rotavirus face lower awareness. Community health workers play a vital role in tracking and following up with families.',
            },
            {
                title: 'Child Protection and Safety',
                detail:
                    'Young children are highly vulnerable to accidents, abuse, and neglect. Child-safe environments — at home, in anganwadis, and in public spaces — require active community vigilance.',
            },
        ],
    },
    {
        id: 'middle-childhood',
        label: 'Middle Childhood',
        range: '7 to 12 Years',
        color: '#FB923C',
        bg: '#FFF7ED',
        border: '#FED7AA',
        emoji: '📚',
        intro:
            'Middle childhood is when children form their identities, friendships, and love (or fear) of learning. This is also when economic pressures on families can begin to steal childhoods — through labour, early marriage, or neglect of education.',
        areas: [
            {
                title: 'Quality Education',
                detail:
                    'Access to school is not enough. Poor teaching quality, multi-grade classes, infrastructure gaps, and lack of learning materials result in children reaching secondary school unable to read or compute.',
            },
            {
                title: 'Child Labour',
                detail:
                    'Economic hardship forces children — often girls and those from marginalised communities — into domestic work, agriculture, or factories instead of classrooms. This must be named, tracked, and addressed.',
            },
            {
                title: 'Health and Hygiene',
                detail:
                    'Menstrual hygiene, worm infestations, skin infections, poor vision, and dental health all affect school attendance and concentration. School health programs can address many of these efficiently.',
            },
            {
                title: 'Extracurricular Opportunities',
                detail:
                    'Sports, arts, music, and cultural activities build confidence, discipline, and teamwork. In most villages these barely exist. Structured enrichment programs unlock hidden potential.',
            },
            {
                title: 'Social and Emotional Development',
                detail:
                    'Bullying, loneliness, low self-esteem, and early exposure to violence or addiction take root in this phase. Social-emotional learning (SEL) curricula and mentorship programs make a measurable difference.',
            },
            {
                title: 'Access to Learning Resources',
                detail:
                    'Books, educational technology, libraries, and science kits are absent in most village schools. Even a small community library can transform a child\'s trajectory.',
            },
            {
                title: 'Nutritional Health',
                detail:
                    'Mid-day meal programs, when well-implemented, improve attendance and learning. Ensuring caloric and protein sufficiency, especially for girls, is a priority in this phase.',
            },
            {
                title: 'Parental Engagement in Education',
                detail:
                    'When parents are active partners in schooling — attending meetings, supporting homework, valuing education — children perform significantly better and are less likely to drop out.',
            },
            {
                title: 'Safe School Environments',
                detail:
                    'Schools must be free from corporal punishment, gender-based discrimination, and bullying. Safe, inclusive schools are a right — and a precondition for learning.',
            },
            {
                title: 'Awareness of Rights and Safety',
                detail:
                    'Children must learn to recognise abuse, unsafe situations, and violations of their rights. Age-appropriate safety education empowers children and reduces vulnerability.',
            },
        ],
    },
    {
        id: 'adolescent',
        label: 'Adolescent',
        range: '13 to 18 Years',
        color: '#A78BFA',
        bg: '#F5F3FF',
        border: '#DDD6FE',
        emoji: '🌟',
        intro:
            'Adolescence is the bridge between childhood and adulthood — a time of immense potential and acute vulnerability. Young people in this phase need trusted adults, relevant knowledge, real opportunities, and the freedom to become themselves.',
        areas: [
            {
                title: 'Higher Education and Career Guidance',
                detail:
                    'Many adolescents — especially first-generation learners — do not know what paths are available to them. Mentorship, career counselling, and exposure visits open worlds that would otherwise remain invisible.',
            },
            {
                title: 'Mental Health and Well-being',
                detail:
                    'Anxiety, depression, grief, identity confusion, and academic pressure are real and often invisible. Communities need to build a culture of emotional safety and access to basic mental health support.',
            },
            {
                title: 'Substance Abuse and Peer Pressure',
                detail:
                    'Tobacco, alcohol, and other substances are increasingly accessible in rural settings. Peer-led awareness, structured activities, and a sense of purpose are protective factors.',
            },
            {
                title: 'Gender Inequality',
                detail:
                    'Girls face disproportionate pressure to limit their ambitions, take on household labour, and marry young. Gender-transformative programs must engage boys and men as active allies.',
            },
            {
                title: 'Access to Technology and Information',
                detail:
                    'Digital literacy is now a life skill. Adolescents without access to the internet, devices, or digital skills are at a compounding disadvantage in education and employment.',
            },
            {
                title: 'Sexual and Reproductive Health Education',
                detail:
                    'Comprehensive, age-appropriate, and culturally sensitive education on puberty, consent, reproductive health, and safe relationships equips young people to make informed choices.',
            },
            {
                title: 'Violence and Bullying',
                detail:
                    'Adolescents — particularly those who are different, marginalised, or outspoken — face bullying, harassment, and gender-based violence both offline and increasingly online.',
            },
            {
                title: 'Vocational Training Opportunities',
                detail:
                    'Not every young person will pursue academic routes. Accessible, quality vocational and skill training in trades, technology, and entrepreneurship is vital for dignified livelihoods.',
            },
            {
                title: 'Participation in Community Activities',
                detail:
                    'When adolescents are given real roles in community decisions, cultural events, and social initiatives, they develop leadership, belonging, and a stake in their village\'s future.',
            },
            {
                title: 'Supportive Family Environment',
                detail:
                    'The single most protective factor for adolescent well-being is a trusted adult at home who listens without judgement. Family strengthening programs build this capacity intentionally.',
            },
        ],
    },
];

export default function AgeGroupsSection() {
    const [activeGroup, setActiveGroup] = useState('infant');
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const group = ageGroups.find((g) => g.id === activeGroup)!;

    return (
        <section id="age-groups" className="py-20 bg-[#FAFAFA]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4">
                        Four Stages, One Vision
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Each stage of childhood has distinct needs, vulnerabilities, and opportunities.
                        Select a stage to explore the focus areas.
                    </p>
                </div>

                {/* Stage tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {ageGroups.map((ag) => (
                        <button
                            key={ag.id}
                            onClick={() => { setActiveGroup(ag.id); setExpandedIndex(null); }}
                            className="flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-semibold transition-all duration-300"
                            style={
                                activeGroup === ag.id
                                    ? { backgroundColor: ag.color, color: '#fff', borderColor: ag.color }
                                    : { backgroundColor: '#fff', color: '#4B5563', borderColor: '#E5E7EB' }
                            }
                        >
                            <span>{ag.emoji}</span>
                            <span>{ag.label}</span>
                            <span className="hidden sm:inline text-xs font-normal opacity-80">· {ag.range}</span>
                        </button>
                    ))}
                </div>

                {/* Active group content */}
                <div
                    className="max-w-5xl mx-auto rounded-2xl p-6 md:p-8 mb-8 border"
                    style={{ backgroundColor: group.bg, borderColor: group.border }}
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">{group.emoji}</span>
                        <div>
                            <h3 className="text-xl font-bold text-[#1F2937]">{group.label}</h3>
                            <p className="text-sm font-medium" style={{ color: group.color }}>{group.range}</p>
                        </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{group.intro}</p>
                </div>

                {/* Expandable areas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
                    {group.areas.map((area, index) => (
                        <div
                            key={area.title}
                            className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
                            style={expandedIndex === index ? { borderColor: group.color } : {}}
                        >
                            <button
                                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                className="w-full px-5 py-4 flex items-center justify-between focus:outline-none text-left"
                            >
                                <span className="font-semibold text-[#1F2937] text-sm">{area.title}</span>
                                {expandedIndex === index ? (
                                    <ChevronUp className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                )}
                            </button>
                            {expandedIndex === index && (
                                <div className="px-5 pb-5 border-t border-gray-100">
                                    <p className="text-gray-600 text-sm leading-relaxed pt-3">{area.detail}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
