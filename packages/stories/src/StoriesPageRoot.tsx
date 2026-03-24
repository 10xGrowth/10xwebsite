'use client';

import { getFeatureConfig, useAppConfig } from '@platform/config';

export function StoriesPageRoot() {
  const appConfig = useAppConfig();
  const storiesConfig = getFeatureConfig(appConfig, 'stories');

  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-4xl mx-auto rounded-3xl border border-dashed border-border bg-card/40 p-10 text-center">
        <h1 className="text-3xl font-bold text-foreground">{storiesConfig.title}</h1>
        <p className="mt-3 text-muted-foreground">{storiesConfig.description}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Stories is scaffolded as a shared platform module and ready for implementation inside
          <code className="ml-1">packages/stories</code>.
        </p>
      </div>
    </main>
  );
}
