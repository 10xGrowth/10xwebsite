export interface EcosystemPlatform {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  slug: string;
  externalLink?: string;
}

export const ecosystemPlatforms: EcosystemPlatform[] = [
  {
    id: 'talentexcel',
    name: 'TalentExcel',
    tagline: 'Lifelong Learning Platform',
    description:
      'A lifelong learning platform for skills, opportunities, and professional growth.',
    icon: '🎓',
    slug: 'talent-excel',
    externalLink: 'https://talentexcel.vercel.app',
  },
  {
    id: 'sevapremi',
    name: 'SevaPremi',
    tagline: 'Community Service Platform',
    description:
      'A citizen-driven platform for solving community challenges through volunteer collaboration.',
    icon: '🙏',
    slug: 'seva-premi',
    externalLink: 'https://sasarjan.notion.site/?source=copy_link',
  },
  {
    id: '10xgrowth',
    name: '10xGrowth',
    tagline: 'Business Acceleration',
    description:
      'An ecosystem supporting entrepreneurs and organizations to grow and innovate.',
    icon: '📈',
    slug: '10x-growth',
    externalLink: 'https://www.10xgrowth.com/',
  },
  {
    id: 'nanhasitara',
    name: 'NanhaSitara',
    tagline: 'Youth Development',
    description:
      'Encouraging young minds to discover their talents and potential.',
    icon: '⭐',
    slug: 'nanha-sitara',
  },
  {
    id: 'happy247',
    name: 'Happy247',
    tagline: 'Wellness & Happiness',
    description:
      'Sharing ideas and insights that nurture happiness and wellbeing.',
    icon: '😊',
    slug: 'happy-247',
    externalLink: 'https://www.instagram.com/happy247.world?igsh=NXZvb3ZicWx4cWYx',
  },
];
