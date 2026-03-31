'use client';

import { getFeatureConfig, useAppConfig } from '@platform/config';
import { PostFeed } from './PostFeed';

export function CommunityPageRoot() {
  const appConfig = useAppConfig();
  const communityConfig = getFeatureConfig(appConfig, 'community');

  const isSevaPremi = appConfig.slug === 'sevapremi';

  return (
    <div className={`min-h-screen ${isSevaPremi ? 'bg-[#080810] text-white' : 'bg-background'}`}>
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-3">
              {communityConfig.title}
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              {communityConfig.description}
            </p>
          </header>
          <PostFeed />
        </div>
      </main>
    </div>
  );
}
