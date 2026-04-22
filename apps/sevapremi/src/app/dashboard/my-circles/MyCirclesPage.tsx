'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useMyCircles, getCategoryConfig } from '@platform/circles';
import { useAuth } from '@platform/auth';
import { cn } from '@platform/ui';
import { Users, Target, MapPin, Plus, Crown, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import type { MappedCircle } from '@platform/circles';

// ── Role display config ────────────────────────────────────────────────────

const ROLE_CONFIG: Record<string, { label: string; className: string }> = {
  creator:     { label: 'Owner',       className: 'bg-amber-100 text-amber-700 border border-amber-200' },
  admin:       { label: 'Admin',       className: 'bg-blue-100 text-blue-700 border border-blue-200' },
  coordinator: { label: 'Coordinator', className: 'bg-purple-100 text-purple-700 border border-purple-200' },
  volunteer:   { label: 'Volunteer',   className: 'bg-green-100 text-green-700 border border-green-200' },
  donor:       { label: 'Donor',       className: 'bg-rose-100 text-rose-700 border border-rose-200' },
  expert:      { label: 'Expert',      className: 'bg-sky-100 text-sky-700 border border-sky-200' },
  auditor:     { label: 'Auditor',     className: 'bg-slate-100 text-slate-700 border border-slate-200' },
  member:      { label: 'Member',      className: 'bg-muted text-muted-foreground border border-border' },
};

function getRoleConfig(role: string) {
  return ROLE_CONFIG[role] ?? ROLE_CONFIG.member;
}

// ── Circle row card ────────────────────────────────────────────────────────

interface MyCircle extends MappedCircle {
  myRole: string;
}

function CircleRow({ circle, userId }: { circle: MyCircle; userId?: string }) {
  const category = getCategoryConfig(circle.category);
  const CategoryIcon = category.icon;
  const isOwner = circle.creatorId === userId || circle.myRole === 'creator';

  // Roles to display: always show the membership role; prepend Owner if isOwner
  const roles: string[] = [];
  if (isOwner && circle.myRole !== 'creator') roles.push('creator');
  roles.push(circle.myRole);

  const circleHref = circle.slug
    ? `/circles/${circle.slug}`
    : circle.publicId
    ? `/circles/${circle.publicId}`
    : `/circles/${circle.id}`;

  const progress = circle.totalMilestones > 0
    ? Math.round((circle.completedMilestones / circle.totalMilestones) * 100)
    : 0;

  return (
    <Link href={circleHref} className="block group">
      <div className="bg-card rounded-2xl border border-border p-5 hover:border-primary/30 hover:shadow-md transition-all duration-200 group-hover:bg-card/80">
        {/* Top row: category + roles */}
        <div className="flex items-center justify-between mb-3 gap-2">
          <span className={cn(
            'inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full',
            category.bgColor, category.color
          )}>
            <CategoryIcon className="h-3.5 w-3.5" />
            {category.label}
          </span>

          <div className="flex items-center gap-1 flex-wrap justify-end">
            {roles.map(role => {
              const cfg = getRoleConfig(role);
              return (
                <span key={role} className={cn('inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full', cfg.className)}>
                  {role === 'creator' && <Crown className="w-3 h-3" />}
                  {cfg.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1">
          {circle.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {circle.description}
        </p>

        {/* Location */}
        {circle.location && (
          <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
            <MapPin className="h-3 w-3" /> {circle.location}
          </p>
        )}

        {/* Progress + members */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {circle.memberCount}{circle.targetMembers ? `/${circle.targetMembers}` : ''} members
          </span>
          {circle.totalMilestones > 0 && (
            <span className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {circle.completedMilestones}/{circle.totalMilestones}
            </span>
          )}
          {progress > 0 && (
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

// ── Tab definitions ────────────────────────────────────────────────────────

type Tab = 'mine' | 'requested' | 'recommended';

const TABS: { id: Tab; label: string }[] = [
  { id: 'mine',        label: 'My Circles' },
  { id: 'requested',   label: 'Requested to Join' },
  { id: 'recommended', label: 'Recommended' },
];

// ── Main component ─────────────────────────────────────────────────────────

export function MyCirclesPage() {
  const { user } = useAuth();
  const { data: circles, isLoading } = useMyCircles();
  const [activeTab, setActiveTab] = useState<Tab>('mine');

  // Partition: My Circles = approved membership (any role that isn't 'pending')
  // Requested = pending membership (when join-request flow is added, filter here)
  const myCircles = circles ?? [];
  // Placeholder: "requested" tab will populate when join-request flow ships
  const requestedCircles: MyCircle[] = [];

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">Circles</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Manage the Circles you are part of or start a new one.</p>
        </div>
        <Link href="/circles/create">
          <Button size="sm" className="gap-1.5 rounded-xl">
            <Plus className="h-4 w-4" /> New Circle
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 p-1 rounded-xl w-fit border border-border">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150',
              activeTab === tab.id
                ? 'bg-white text-foreground shadow-sm border border-border'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
            {tab.id === 'mine' && myCircles.length > 0 && (
              <span className="ml-1.5 text-[10px] bg-primary/10 text-primary font-semibold px-1.5 py-0.5 rounded-full">
                {myCircles.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── My Circles tab ─────────────────────────────────────────────── */}
      {activeTab === 'mine' && (
        <>
          {isLoading && (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {!isLoading && myCircles.length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
              <p className="font-medium text-foreground mb-1">You haven&apos;t joined any Circles yet</p>
              <p className="text-sm text-muted-foreground mb-5">Find a Circle that matches your cause, or start your own.</p>
              <div className="flex items-center justify-center gap-3">
                <Link href="/circles">
                  <Button variant="outline" size="sm">Browse Circles</Button>
                </Link>
                <Link href="/circles/create">
                  <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Start One</Button>
                </Link>
              </div>
            </div>
          )}

          {!isLoading && myCircles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myCircles.map(circle => (
                <CircleRow key={circle.id} circle={circle} userId={user?.id} />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Requested to Join tab ──────────────────────────────────────── */}
      {activeTab === 'requested' && (
        <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          {requestedCircles.length === 0 ? (
            <>
              <p className="font-medium text-foreground mb-1">No pending requests</p>
              <p className="text-sm text-muted-foreground">When you request to join a private Circle, it will appear here.</p>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {requestedCircles.map(circle => (
                <CircleRow key={circle.id} circle={circle} userId={user?.id} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Recommended tab ────────────────────────────────────────────── */}
      {activeTab === 'recommended' && (
        <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
          <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="font-medium text-foreground mb-1">Recommendations coming soon</p>
          <p className="text-sm text-muted-foreground mb-5">
            We&apos;ll suggest Circles based on your causes, location, and profile.
          </p>
          <Link href="/circles">
            <Button variant="outline" size="sm">Browse all Circles</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
