'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@platform/auth';
import { formatDistanceToNow, format } from 'date-fns';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';
import { Users, FileText, ThumbsUp, MessageSquare, Shield, TrendingUp } from 'lucide-react';
import { getPostTypeConfig, POST_TYPE_CONFIGS } from '@platform/community';
import { cn } from '@platform/ui';
import { Badge } from '@platform/ui/components/badge';

const PIE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

type Stats = {
  totals: { users: number; posts: number; likes: number; comments: number; admins: number };
  postsByType: { postType: string; count: number }[];
  profileTypeDistribution: { slug: string; label: string; count: number }[];
  usersPerApp: { slug: string; name: string; count: number }[];
  userGrowth: { date: string; count: number }[];
  postGrowth: { date: string; count: number }[];
  recentUsers: { id: string; fullName: string; email: string; isAdmin: boolean; createdAt: string }[];
  recentPosts: { id: string; title: string | null; description: string; postType: string; createdAt: string; authorName: string | null }[];
};

function StatCard({ label, value, icon: Icon, color, bg }: { label: string; value: number; icon: any; color: string; bg: string }) {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 flex items-center gap-4">
      <div className={cn('p-3 rounded-xl', bg, color)}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-2xl font-bold text-foreground">{value.toLocaleString()}</p>
      </div>
    </div>
  );
}

export function AdminAnalytics() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) return;
      fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${session.access_token}` } })
        .then((r) => r.json())
        .then((d) => { setStats(d); setLoading(false); })
        .catch(() => { setError('Failed to load stats'); setLoading(false); });
    });
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center py-24">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary" />
    </div>
  );
  if (error || !stats) return <p className="text-destructive text-sm">{error ?? 'No data'}</p>;

  // Enrich posts by type with config colors
  const postsChartData = stats.postsByType.map((p) => {
    const config = getPostTypeConfig(p.postType);
    return { name: config.label, count: p.count, fill: '#6366f1' };
  });

  // Format growth data
  const growthData = stats.userGrowth.map((u, i) => ({
    date: format(new Date(u.date), 'MMM d'),
    users: u.count,
    posts: stats.postGrowth[i]?.count ?? 0,
  }));

  return (
    <div className="space-y-8">
      {/* Totals row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Total Users" value={stats.totals.users} icon={Users} color="text-primary" bg="bg-primary/10" />
        <StatCard label="Total Posts" value={stats.totals.posts} icon={FileText} color="text-violet-500" bg="bg-violet-500/10" />
        <StatCard label="Total Likes" value={stats.totals.likes} icon={ThumbsUp} color="text-emerald-500" bg="bg-emerald-500/10" />
        <StatCard label="Comments" value={stats.totals.comments} icon={MessageSquare} color="text-amber-500" bg="bg-amber-500/10" />
        <StatCard label="Admins" value={stats.totals.admins} icon={Shield} color="text-destructive" bg="bg-destructive/10" />
      </div>

      {/* Growth chart */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Growth — Last 30 Days</h3>
        </div>
        {growthData.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-8">No activity in the last 30 days</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} dot={false} name="New Users" />
              <Line type="monotone" dataKey="posts" stroke="#10b981" strokeWidth={2} dot={false} name="New Posts" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Middle row: posts by type + profile type distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Posts by type — dynamic */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="text-sm font-semibold text-foreground mb-6">Posts by Type</h3>
          {postsChartData.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">No posts yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={postsChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {postsChartData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Profile type distribution — dynamic from DB */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="text-sm font-semibold text-foreground mb-6">Profile Types</h3>
          {stats.profileTypeDistribution.every((p) => p.count === 0) ? (
            <p className="text-center text-sm text-muted-foreground py-8">No user profiles yet</p>
          ) : (
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="60%" height={180}>
                <PieChart>
                  <Pie data={stats.profileTypeDistribution} dataKey="count" nameKey="label" cx="50%" cy="50%" outerRadius={70} innerRadius={40}>
                    {stats.profileTypeDistribution.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {stats.profileTypeDistribution.map((p, i) => (
                  <div key={p.slug} className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                    <span className="text-xs text-muted-foreground capitalize">{p.label}</span>
                    <span className="text-xs font-medium text-foreground ml-auto pl-4">{p.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Users per app — dynamic */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Members per App</h3>
        <div className="flex flex-wrap gap-4">
          {stats.usersPerApp.map((a, i) => (
            <div key={a.slug} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-muted/30 min-w-[140px]">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
              <div>
                <p className="text-xs font-medium text-foreground">{a.name}</p>
                <p className="text-lg font-bold text-foreground">{a.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent users */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Users</h3>
          <div className="space-y-3">
            {stats.recentUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {u.fullName.slice(0, 1).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-medium text-foreground truncate">{u.fullName}</p>
                    {u.isAdmin && <Badge variant="outline" className="text-[9px] bg-destructive/10 text-destructive border-destructive/20 py-0">admin</Badge>}
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate">{u.email}</p>
                </div>
                <span className="text-[11px] text-muted-foreground flex-shrink-0">
                  {u.createdAt ? formatDistanceToNow(new Date(u.createdAt), { addSuffix: true }) : ''}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent posts */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Posts</h3>
          <div className="space-y-3">
            {stats.recentPosts.map((p) => {
              const config = getPostTypeConfig(p.postType);
              return (
                <div key={p.id} className="flex items-start gap-3">
                  <div className={cn('p-1.5 rounded-lg flex-shrink-0', config.bgColor, config.color)}>
                    <config.icon className="h-3 w-3" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{p.title ?? p.description}</p>
                    <p className="text-[11px] text-muted-foreground">{p.authorName ?? 'Unknown'}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground flex-shrink-0">
                    {p.createdAt ? formatDistanceToNow(new Date(p.createdAt), { addSuffix: true }) : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
