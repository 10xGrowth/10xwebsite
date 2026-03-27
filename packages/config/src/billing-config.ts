/**
 * Billing and Credit Configuration
 * 
 * Centralized location for all token-related business logic.
 * Developers can modify this file to change initial bonuses or costs
 * without touching the core application logic.
 */

export interface PlanLimit {
  profiles: number;
  postsPerMonth: number;
  commentsPerDay: number;
  circles: number;
  jobApplicationsPerMonth: number;
  hasAI: boolean;
  hasAnalytics: 'basic' | 'advanced' | 'none';
  hasPrioritySupport: boolean;
}

export interface BillingRules {
  initialCredits: number;
  costs: {
    profile: number;
    [key: string]: number; // Extensible for jobs, posts, etc.
  };
  limits: PlanLimit;
}

export const SUBSCRIPTION_PLANS = {
  free: {
    id: 'free',
    name: 'Free Plan',
    price: 0,
    credits: 10,
    interval: 'month',
    features: [
      '2-3 Profiles max',
      '5 Posts per month',
      '10 Comments per day',
      '2 Circles max',
      '3 Job applications / mo'
    ],
    limits: {
      profiles: 3,
      postsPerMonth: 5,
      commentsPerDay: 10,
      circles: 2,
      jobApplicationsPerMonth: 3,
      hasAI: false,
      hasAnalytics: 'none',
      hasPrioritySupport: false,
    }
  },
  tier1: {
    id: 'pro', // Mapping to existing 'pro' in DB
    name: 'Growth (Tier 1)',
    price: 100,
    credits: 30,
    interval: 'month',
    features: [
      '5-6 Profiles max',
      '10 Posts per month',
      'Unlimited Comments',
      '5 Circles max',
      'Unlimited Job apps',
      'AI Content Generation',
      'Basic Analytics'
    ],
    limits: {
      profiles: 6,
      postsPerMonth: 10,
      commentsPerDay: Infinity,
      circles: 5,
      jobApplicationsPerMonth: Infinity,
      hasAI: true,
      hasAnalytics: 'basic',
      hasPrioritySupport: false,
    }
  },
  tier2: {
    id: 'enterprise', // Mapping to existing 'enterprise' in DB
    name: 'Power User (Tier 2)',
    price: 500,
    credits: 50,
    interval: 'month',
    features: [
      'Unlimited Profiles',
      'Unlimited Posts',
      '10 Circles max',
      'Create own community',
      'Priority Job visibility',
      'Advanced Analytics',
      'Profile Boost & Badge'
    ],
    limits: {
      profiles: Infinity,
      postsPerMonth: Infinity,
      commentsPerDay: Infinity,
      circles: 10,
      jobApplicationsPerMonth: Infinity,
      hasAI: true,
      hasAnalytics: 'advanced',
      hasPrioritySupport: true,
    }
  }
} as const;


export const BILLING_CONFIG: Record<string, Partial<BillingRules>> = {
  // Global defaults
  default: {
    initialCredits: 4,
    costs: {
      profile: 1,
      job: 2,
      investment: 5,
    },
  },

  // Role-specific overrides
  entrepreneur: {
    initialCredits: 7, // Entrepreneurs get more tokens to start
  },
  
  investor: {
    initialCredits: 0, // Investors get NO free credits to start
    costs: {
      profile: 5, // Investor profiles are more expensive
    },
  },

  
  student: {
    initialCredits: 10, // Students get a large education bonus
  },
};

/**
 * Helper to get billing rules for a specific profile type/role.
 * Falls back to 'default' for any missing values.
 */
export function getBillingRules(role?: string, plan: string = 'free'): BillingRules {
  const defaults = BILLING_CONFIG.default as Partial<BillingRules>;
  const overrides = role ? BILLING_CONFIG[role] : null;
  
  const planDetails = (SUBSCRIPTION_PLANS as any)[plan] || SUBSCRIPTION_PLANS.free;

  return {
    initialCredits: overrides?.initialCredits ?? defaults.initialCredits ?? 10,
    costs: {
      ...defaults.costs,
      ...overrides?.costs,
    } as any,
    limits: planDetails.limits,
  };
}
