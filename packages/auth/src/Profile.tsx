'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useGlobalProfile, useUserProfiles, useProfileTypes } from "@/hooks/use-profile";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { User, Plus, Pencil, Trash2, Save, X, Briefcase, GraduationCap, TrendingUp, Lightbulb } from "lucide-react";

const typeIcons: Record<string, React.ElementType> = {
  entrepreneur: Lightbulb,
  investor: TrendingUp,
  student: GraduationCap,
  professional: Briefcase,
};

const typeColors: Record<string, string> = {
  entrepreneur: "bg-amber-100 text-amber-700",
  investor: "bg-emerald-100 text-emerald-700",
  student: "bg-blue-100 text-blue-700",
  professional: "bg-purple-100 text-purple-700",
};

export default function Profile() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading, updateProfile } = useGlobalProfile();
  const { profiles: userProfiles, loading: profilesLoading, createProfile, updateProfile: updateUserProfile, deleteProfile } = useUserProfiles();
  const { types: profileTypes } = useProfileTypes();

  // Global profile form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [editingGlobal, setEditingGlobal] = useState(false);
  const [savingGlobal, setSavingGlobal] = useState(false);

  // New profile form state
  const [showNewProfile, setShowNewProfile] = useState(false);
  const [newProfileTypeId, setNewProfileTypeId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBio, setNewBio] = useState("");
  const [newOrg, setNewOrg] = useState("");
  const [creatingProfile, setCreatingProfile] = useState(false);

  // Edit profile state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editOrg, setEditOrg] = useState("");

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || "");
      setPhone(profile.phone || "");
      setLocation(profile.location || "");
    }
  }, [profile]);

  const handleSaveGlobal = async () => {
    setSavingGlobal(true);
    const { error } = await updateProfile({ fullName, phone, location }) || {};
    if (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to update profile" });
    } else {
      toast({ title: "Profile updated" });
      setEditingGlobal(false);
    }
    setSavingGlobal(false);
  };

  const handleCreateProfile = async () => {
    if (!newProfileTypeId || !newTitle) {
      toast({ variant: "destructive", title: "Required", description: "Please select a type and enter a title" });
      return;
    }
    setCreatingProfile(true);
    const { error } = await createProfile({
      profileTypeId: newProfileTypeId,
      title: newTitle,
      bio: newBio || undefined,
      organization: newOrg || undefined,
      isPrimary: userProfiles.length === 0,
    });
    if (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to create profile" });
    } else {
      toast({ title: "Profile created" });
      setShowNewProfile(false);
      setNewProfileTypeId("");
      setNewTitle("");
      setNewBio("");
      setNewOrg("");
    }
    setCreatingProfile(false);
  };

  const handleUpdateUserProfile = async (id: string) => {
    const { error } = await updateUserProfile(id, {
      title: editTitle,
      bio: editBio,
      organization: editOrg,
    });
    if (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to update" });
    } else {
      toast({ title: "Profile updated" });
      setEditingId(null);
    }
  };

  const handleDeleteProfile = async (id: string) => {
    const { error } = await deleteProfile(id);
    if (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to delete" });
    } else {
      toast({ title: "Profile deleted" });
    }
  };

  const startEditing = (p: typeof userProfiles[0]) => {
    setEditingId(p.id);
    setEditTitle(p.title);
    setEditBio(p.bio || "");
    setEditOrg(p.organization || "");
  };

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[hsl(var(--blue-tech))]" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 pt-24">
      <Navigation />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Global Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
              <User className="mr-3 text-[hsl(var(--blue-tech))]" /> Global Profile
            </h2>
            {!editingGlobal && (
              <Button variant="outline" size="sm" onClick={() => setEditingGlobal(true)}>
                <Pencil className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
          </div>

          <p className="text-sm text-slate-500 mb-6">This information is shared across all apps (10xGrowth, SaSarjan, TalentExcel).</p>

          {editingGlobal ? (
            <div className="space-y-4 max-w-lg">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={location} onChange={e => setLocation(e.target.value)} placeholder="City, Country" />
              </div>
              <div className="flex gap-3 pt-2">
                <Button onClick={handleSaveGlobal} disabled={savingGlobal} className="bg-[hsl(var(--blue-tech))] text-white">
                  <Save className="mr-2 h-4 w-4" /> {savingGlobal ? "Saving..." : "Save"}
                </Button>
                <Button variant="outline" onClick={() => setEditingGlobal(false)}>
                  <X className="mr-2 h-4 w-4" /> Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-w-lg">
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-900 font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Full Name</span>
                <span className="text-slate-900 font-medium">{profile?.fullName || "Not set"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Phone</span>
                <span className="text-slate-900 font-medium">{profile?.phone || "Not set"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Location</span>
                <span className="text-slate-900 font-medium">{profile?.location || "Not set"}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* User Profiles Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">My Profiles</h2>
            <Button onClick={() => setShowNewProfile(true)} className="bg-[hsl(var(--blue-tech))] text-white">
              <Plus className="mr-2 h-4 w-4" /> Add Profile
            </Button>
          </div>
          <p className="text-sm text-slate-500 mb-6">
            You can have multiple profiles — e.g. &quot;Student of Technology&quot; and &quot;Student of Business&quot; are two separate student profiles.
          </p>

          {/* New Profile Form */}
          {showNewProfile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-slate-50 rounded-2xl p-6 mb-6 border border-slate-200"
            >
              <h3 className="font-semibold text-slate-900 mb-4">Create New Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Profile Type</Label>
                  <Select value={newProfileTypeId} onValueChange={setNewProfileTypeId}>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      {profileTypes.map(t => (
                        <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Title</Label>
                  <Input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Student of AI & ML" />
                </div>
                <div>
                  <Label>Organization</Label>
                  <Input value={newOrg} onChange={e => setNewOrg(e.target.value)} placeholder="Company, school, fund..." />
                </div>
                <div className="md:col-span-2">
                  <Label>Bio</Label>
                  <Textarea value={newBio} onChange={e => setNewBio(e.target.value)} placeholder="Tell us about this role..." rows={3} />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button onClick={handleCreateProfile} disabled={creatingProfile} className="bg-[hsl(var(--blue-tech))] text-white">
                  {creatingProfile ? "Creating..." : "Create Profile"}
                </Button>
                <Button variant="outline" onClick={() => setShowNewProfile(false)}>Cancel</Button>
              </div>
            </motion.div>
          )}

          {/* Existing Profiles */}
          {profilesLoading ? (
            <div className="text-center py-8 text-slate-400">Loading profiles...</div>
          ) : userProfiles.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No profiles yet. Click &quot;Add Profile&quot; to create your first one.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userProfiles.map((p, i) => {
                const typeSlug = (p as any).profile_type?.slug || "";
                const Icon = typeIcons[typeSlug] || User;
                const colorClass = typeColors[typeSlug] || "bg-slate-100 text-slate-700";
                const isEditing = editingId === p.id;

                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border border-slate-100 rounded-2xl p-6"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <Input value={editTitle} onChange={e => setEditTitle(e.target.value)} placeholder="Title" />
                        <Input value={editOrg} onChange={e => setEditOrg(e.target.value)} placeholder="Organization" />
                        <Textarea value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Bio" rows={2} />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleUpdateUserProfile(p.id)} className="bg-[hsl(var(--blue-tech))] text-white">
                            <Save className="mr-1 h-3 w-3" /> Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl ${colorClass}`}>
                            <Icon size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-slate-900">{p.title}</h3>
                              {p.isPrimary && (
                                <span className="text-xs bg-[hsl(var(--blue-tech))]/10 text-[hsl(var(--blue-tech))] px-2 py-0.5 rounded-full">Primary</span>
                              )}
                            </div>
                            <p className="text-sm text-slate-500 capitalize">{(p as any).profile_type?.label || "Unknown type"}</p>
                            {p.organization && <p className="text-sm text-slate-600 mt-1">{p.organization}</p>}
                            {p.bio && <p className="text-sm text-slate-500 mt-2">{p.bio}</p>}
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => startEditing(p)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={() => handleDeleteProfile(p.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
