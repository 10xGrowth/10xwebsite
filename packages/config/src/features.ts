import type {
  AppConfig,
  AppFeatureKey,
  ChatFeatureConfig,
  CirclesFeatureConfig,
  CommunityFeatureConfig,
  NavLink,
  StoriesFeatureConfig,
} from "./types";

type FeatureConfigMap = {
  stories: StoriesFeatureConfig;
  community: CommunityFeatureConfig;
  circles: CirclesFeatureConfig;
  chat: ChatFeatureConfig;
};

const DEFAULT_FEATURE_ROUTES: Record<AppFeatureKey, string> = {
  stories: "/stories",
  community: "/community",
  circles: "/circles",
  chat: "/chat",
};

const DEFAULT_FEATURE_CONFIGS: FeatureConfigMap = {
  stories: {
    enabled: false,
    route: DEFAULT_FEATURE_ROUTES.stories,
    navLabel: "Stories",
    title: "Stories",
    description: "Share quick updates with your community.",
  },
  community: {
    enabled: false,
    route: DEFAULT_FEATURE_ROUTES.community,
    navLabel: "Community",
    title: "Community Feed",
    description: "Connect, share, and grow with the community.",
    allowCrossApp: false,
    composerTitle: "Share with the Community",
    composerPlaceholder: "What's on your mind? Share an idea, story, or opportunity...",
  },
  circles: {
    enabled: false,
    route: DEFAULT_FEATURE_ROUTES.circles,
    navLabel: "Circles",
    title: "Discover Circles",
    description: "Find active circles and join the action.",
  },
  chat: {
    enabled: false,
    route: DEFAULT_FEATURE_ROUTES.chat,
    navLabel: "Chat",
    title: "AI Chat",
    description: "Chat with your app's AI guide.",
  },
};

export function getFeatureConfig<K extends AppFeatureKey>(
  appConfig: AppConfig,
  featureKey: K,
): FeatureConfigMap[K] {
  const featureConfig = (appConfig.features?.[featureKey] ??
    {}) as Partial<FeatureConfigMap[K]>;
  return {
    ...DEFAULT_FEATURE_CONFIGS[featureKey],
    ...featureConfig,
    route: featureConfig.route ?? DEFAULT_FEATURE_CONFIGS[featureKey].route,
    navLabel: featureConfig.navLabel ?? DEFAULT_FEATURE_CONFIGS[featureKey].navLabel,
    title: featureConfig.title ?? DEFAULT_FEATURE_CONFIGS[featureKey].title,
    description:
      featureConfig.description ?? DEFAULT_FEATURE_CONFIGS[featureKey].description,
  } as FeatureConfigMap[K];
}

export function isFeatureEnabled(
  appConfig: AppConfig,
  featureKey: AppFeatureKey,
): boolean {
  return getFeatureConfig(appConfig, featureKey).enabled;
}

export function getFeatureRoute(
  appConfig: AppConfig,
  featureKey: AppFeatureKey,
): string {
  return getFeatureConfig(appConfig, featureKey).route ?? DEFAULT_FEATURE_ROUTES[featureKey];
}

export function getVisibleNavLinks(appConfig: AppConfig): NavLink[] {
  return appConfig.navLinks
    .filter((link) => !link.feature || isFeatureEnabled(appConfig, link.feature))
    .map((link) => resolveNavLink(appConfig, link))
    .filter((link): link is NavLink => Boolean(link));
}

function resolveNavLink(appConfig: AppConfig, link: NavLink): NavLink | null {
  if (link.feature && !isFeatureEnabled(appConfig, link.feature)) {
    return null;
  }

  const resolvedChildren = link.children
    ?.filter((child) => !child.feature || isFeatureEnabled(appConfig, child.feature))
    .map((child) => resolveNavLink(appConfig, child))
    .filter((child): child is NavLink => Boolean(child));

  if (link.children && resolvedChildren && resolvedChildren.length === 0) {
    return null;
  }

  if (!link.feature) {
    return resolvedChildren ? { ...link, children: resolvedChildren } : link;
  }

  const featureConfig = getFeatureConfig(appConfig, link.feature);
  return {
    ...link,
    label: featureConfig.navLabel ?? link.label,
    href: featureConfig.route ?? link.href,
    children: resolvedChildren,
  };
}

export function isFeatureRoute(appConfig: AppConfig, href: string, featureKey: AppFeatureKey) {
  const route = getFeatureRoute(appConfig, featureKey);
  return href === route || href.startsWith(`${route}/`);
}
