/**
 * Billing and Credit Configuration
 * 
 * Centralized location for all token-related business logic.
 * Developers can modify this file to change initial bonuses or costs
 * without touching the core application logic.
 */

export interface BillingRules {
  initialCredits: number;
  costs: {
    profile: number;
    [key: string]: number; // Extensible for jobs, posts, etc.
  };
}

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
    initialCredits: 4,
    costs: {
      profile: 2, // Example: Investor profiles are more expensive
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
export function getBillingRules(role?: string): BillingRules {
  const defaults = BILLING_CONFIG.default as BillingRules;
  const overrides = role ? BILLING_CONFIG[role] : null;

  if (!overrides) return defaults;

  return {
    initialCredits: overrides.initialCredits ?? defaults.initialCredits,
    costs: {
      ...defaults.costs,
      ...overrides.costs,
    },
  };
}
