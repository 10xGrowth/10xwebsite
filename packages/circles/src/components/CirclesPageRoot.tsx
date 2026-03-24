'use client';

import { getFeatureConfig, useAppConfig } from '@platform/config';
import { CircleFeed } from './CircleFeed';

export function CirclesPageRoot() {
  const appConfig = useAppConfig();
  const circlesConfig = getFeatureConfig(appConfig, 'circles');

  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {circlesConfig.title}
          </h1>
          <p className="text-muted-foreground">{circlesConfig.description}</p>
        </div>
        <CircleFeed />
      </div>
    </main>
  );
}
