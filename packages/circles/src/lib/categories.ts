import { Leaf, BookOpen, HeartPulse, Droplets, Users, Tractor } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AppConfig } from '@platform/config';
import { getFeatureConfig } from '@platform/config';

export interface CircleCategoryConfig {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  description: string;
}

export const CIRCLE_CATEGORIES: CircleCategoryConfig[] = [
  {
    value: 'environment',
    label: 'Environment',
    icon: Leaf,
    color: 'text-[#007D4F]',
    bgColor: 'bg-[#007D4F]/10',
    description: 'Tree planting, waste management, water conservation',
  },
  {
    value: 'education',
    label: 'Education',
    icon: BookOpen,
    color: 'text-[#8B8B00]',
    bgColor: 'bg-[#ECEC2B]/20',
    description: 'Literacy, tutoring, school support',
  },
  {
    value: 'health',
    label: 'Health',
    icon: HeartPulse,
    color: 'text-[#A0404A]',
    bgColor: 'bg-[#D87E8C]/15',
    description: 'De-addiction, wellness camps, blood donation',
  },
  {
    value: 'sanitation',
    label: 'Sanitation',
    icon: Droplets,
    color: 'text-[#38768B]',
    bgColor: 'bg-[#38768B]/10',
    description: 'Cleanliness drives, toilet construction',
  },
  {
    value: 'womens_empowerment',
    label: "Women's Empowerment",
    icon: Users,
    color: 'text-[#7A4E7A]',
    bgColor: 'bg-[#B97E9C]/15',
    description: 'Self-help groups, safety, skill training',
  },
  {
    value: 'rural_development',
    label: 'Rural Development',
    icon: Tractor,
    color: 'text-[#0056D6]',
    bgColor: 'bg-[#0056D6]/10',
    description: 'Infrastructure, farming support',
  },
];

export function getCategoryConfig(value: string): CircleCategoryConfig {
  return (
    CIRCLE_CATEGORIES.find((c) => c.value === value) ?? {
      value,
      label: value,
      icon: Leaf,
      color: 'text-gray-600',
      bgColor: 'bg-gray-500/10',
      description: '',
    }
  );
}

export function getAvailableCircleCategories(appConfig?: AppConfig): CircleCategoryConfig[] {
  if (!appConfig) return CIRCLE_CATEGORIES;

  const configuredCategories = getFeatureConfig(appConfig, 'circles').allowedCategories;
  if (!configuredCategories || configuredCategories.length === 0) {
    return CIRCLE_CATEGORIES;
  }

  return CIRCLE_CATEGORIES.filter((category) =>
    configuredCategories.includes(category.value)
  );
}
