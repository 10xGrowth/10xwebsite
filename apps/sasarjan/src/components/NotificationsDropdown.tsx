'use client';

import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@platform/ui/components/dropdown-menu";
import { Button } from "@platform/ui/components/button";
import { useAuth } from '@platform/auth';
import { getNotificationsAction, markNotificationsReadAction } from '@platform/community/server';
import { ScrollArea } from "@platform/ui/components/scroll-area";

function timeAgo(date: string | Date) {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + "y ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + "mo ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + "d ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + "h ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "m ago";
  if (Math.floor(seconds) < 5) return "just now";
  return Math.floor(seconds) + "s ago";
}

export function NotificationsDropdown() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    
    const fetchNotifs = async () => {
      const res = await getNotificationsAction(user.id);
      if (res.success && res.data) {
        setNotifications(res.data);
        setUnreadCount(res.data.filter((n: any) => !n.isRead).length);
      }
    };
    
    fetchNotifs();
    
    // Polling every 3s for near real-time feedback
    const intval = setInterval(fetchNotifs, 3000);
    return () => clearInterval(intval);
  }, [user]);

  const handleOpenPhase = async (open: boolean) => {
    if (open && unreadCount > 0 && user) {
      setUnreadCount(0);
      await markNotificationsReadAction(user.id);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    }
  };

  if (!user) return null;

  return (
    <DropdownMenu onOpenChange={handleOpenPhase}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative mr-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full h-10 w-10">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-green-500 ring-2 ring-[#0F172A]" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80" forceMount>
        <DropdownMenuLabel className="font-semibold">Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ScrollArea className="h-80">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No new notifications
            </div>
          ) : (
            notifications.map((notif) => (
              <DropdownMenuItem key={notif.id} className="flex flex-col items-start p-3 gap-1 cursor-default">
                <div className="flex items-start justify-between w-full">
                  <span className={`text-sm ${!notif.isRead ? 'font-medium' : 'text-muted-foreground'}`}>
                    {notif.message}
                  </span>
                  {!notif.isRead && <span className="h-1.5 w-1.5 rounded-full bg-green-500 mt-1 shrink-0" />}
                </div>
                <span className="text-xs text-muted-foreground">
                  {notif.createdAt ? timeAgo(notif.createdAt) : ''}
                </span>
              </DropdownMenuItem>
            ))
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
