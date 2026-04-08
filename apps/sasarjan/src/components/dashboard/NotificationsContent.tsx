'use client';

import React from 'react';
import { useNotifications } from '@platform/community';
import { formatDistanceToNow } from 'date-fns';
import { Bell, CheckCircle, Info, MessageSquare, Heart, Share2, MoreHorizontal, Check } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@platform/ui';

interface NotificationsContentProps {
  className?: string;
}

export function NotificationsContent({ className }: NotificationsContentProps) {
  const { notifications, isLoading, markAsRead, markAllAsRead } = useNotifications();

  const getIcon = (type: string) => {
    switch (type) {
      case 'comment':
        return <MessageSquare className="h-4 w-4 text-blue-500" />;
      case 'like':
        return <Heart className="h-4 w-4 text-rose-500" />;
      case 'share':
        return <Share2 className="h-4 w-4 text-emerald-500" />;
      case 'new_response':
        return <CheckCircle className="h-4 w-4 text-orange-500" />;
      default:
        return <Info className="h-4 w-4 text-slate-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className={cn("p-6 space-y-4", className)}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-muted animate-pulse rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("p-6", className)}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground mt-1">Manage your activity alerts and updates.</p>
        </div>
        
        {notifications.length > 0 && (
          <button 
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-xl transition-all border border-primary/20"
          >
            <Check className="h-4 w-4" />
            Mark all as read
          </button>
        )}
      </div>

      <div className="grid gap-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
            <div className="p-4 bg-background rounded-2xl shadow-sm mb-4">
              <Bell className="h-8 w-8 text-muted-foreground/30" />
            </div>
            <h3 className="text-lg font-semibold">All caught up!</h3>
            <p className="text-muted-foreground max-w-xs text-center mt-1">
              You don't have any notifications at the moment.
            </p>
          </div>
        ) : (
          notifications.map((n: any) => (
            <div 
              key={n.id}
              className={cn(
                "group relative p-5 rounded-2xl border transition-all hover:shadow-md flex items-start gap-4",
                n.is_read 
                  ? "bg-card border-border hover:border-primary/20" 
                  : "bg-primary/5 border-primary/20 shadow-sm"
              )}
            >
              <div className={cn(
                "p-3 rounded-xl flex-shrink-0 mt-1",
                n.is_read ? "bg-muted text-muted-foreground" : "bg-primary/20 text-primary"
              )}>
                {getIcon(n.type)}
              </div>
              
              <div className="flex-1 min-w-0 pr-10">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-bold text-base truncate pr-4">
                    {n.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground whitespace-nowrap bg-muted px-2 py-0.5 rounded">
                    {formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                  {n.body}
                </p>
                
                <div className="flex items-center gap-3">
                  {n.link && (
                    <Link 
                      href={n.link}
                      onClick={() => !n.is_read && markAsRead(n.id)}
                      className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
                    >
                      View Details
                      <MoreHorizontal className="h-3 w-3" />
                    </Link>
                  )}
                  {!n.is_read && (
                    <button 
                      onClick={() => markAsRead(n.id)}
                      className="text-[10px] font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                    >
                      <Check className="h-3 w-3" />
                      Mark read
                    </button>
                  )}
                </div>
              </div>
              
              {!n.is_read && (
                <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.5)]"></div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
