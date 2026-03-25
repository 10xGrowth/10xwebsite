'use client';

import { getFeatureConfig, useAppConfig } from '@platform/config';
import type { ChatWidgetConfig } from './types';
import { ChatWidget } from './ChatWidget';

export function ChatPageRoot({
  config,
  className,
}: {
  config: ChatWidgetConfig;
  className?: string;
}) {
  const appConfig = useAppConfig();
  const chatConfig = getFeatureConfig(appConfig, 'chat');

  return (
    <div className={className ?? 'flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col'}>
      <header className="mb-4">
        <h1 className="text-3xl font-bold text-foreground">{chatConfig.title}</h1>
        <p className="text-sm text-muted-foreground mt-2">{chatConfig.description}</p>
      </header>
      <div className="flex-1 min-h-0">
        <ChatWidget config={config} variant="inline" />
      </div>
    </div>
  );
}
