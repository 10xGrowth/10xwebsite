'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./use-auth";
import { useGlobalProfile, useUserProfiles, useProfileTypes } from "./use-profile";
import { useAppConfig } from "@platform/config";
import { supabase } from "./supabase";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Label } from "@platform/ui/components/label";
import { Textarea } from "@platform/ui/components/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast, cn } from "@platform/ui";
import { motion } from "framer-motion";
import { User, Plus, Pencil, Trash2, Save, X } from "lucide-react";
import { PROFILE_TYPE_OPTIONS, TYPE_ICONS, TYPE_COLORS } from "./constants";


export default function Profile({ 
  navigation,
  containerClassName 
}: { 
  navigation?: React.ReactNode;
  containerClassName?: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const { slug: currentAppSlug } = useAppConfig();
  const { profile, loading: profileLoading, updateProfile } = useGlobalProfile();
  const { profiles: allProfiles, loading: profilesLoading, createProfile, updateProfile: updateUserProfile, deleteProfile } = useUserProfiles({ allApps: true });
  const { types: profileTypes } = useProfileTypes();

  const userProfiles = allProfiles.filter(p => !p.app || p.app.slug === currentAppSlug);
  const otherAppProfiles = allProfiles.filter(p => p.app && p.app.slug !== currentAppSlug);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [editingGlobal, setEditingGlobal] = useState(false);
  const [savingGlobal, setSavingGlobal] = useState(false);

  const [showNewProfile, setShowNewProfile] = useState(false);
  const [newProfileTypeId, setNewProfileTypeId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBio, setNewBio] = useState("");
  const [newOrg, setNewOrg] = useState("");
  const [creatingProfile, setCreatingProfile] = useState(false);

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
    
    // Resolve slug to UUID with self-healing
    let selectedType = profileTypes.find(t => t.slug === newProfileTypeId);
    
    if (!selectedType) {
      // Attempt to create the missing type on the fly
      const option = PROFILE_TYPE_OPTIONS.find(o => o.value === newProfileTypeId);
      if (option) {
        const { data, error: insertError } = await supabase
          .from("profile_types")
          .insert({ slug: option.slug, label: option.label })
          .select()
          .single();
        
        if (!insertError && data) {
          selectedType = data;
        }
      }
    }

    if (!selectedType) {
      toast({ 
        variant: "destructive", 
        title: "Configuration Error", 
        description: "Could not resolve profile type. This usually happens if the database isn't seeded and RLS prevents auto-setup." 
      });
      setCreatingProfile(false);
      return;
    }

    const { error } = await createProfile({
      profileTypeId: selectedType.id,
      title: newTitle,
      bio: newBio || undefined,
      organization: newOrg || undefined,
      isPrimary: userProfiles.length === 0,
    });
    if (error) {
      toast({ 
        variant: "destructive", 
        title: "Error", 
        description: error.message || "Failed to create profile" 
      });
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
      <div className="min-h-screen flex items-center justify-center bg-background/50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className={cn("min-h-screen bg-background/30 pt-24", containerClassName)}>
      {navigation}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl p-8 border border-border shadow-sm mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <User className="mr-3 text-primary" /> Global Profile
            </h2>
            {!editingGlobal && (
              <Button variant="outline" size="sm" onClick={() => setEditingGlobal(true)}>
                <Pencil className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            This information is shared across all apps in the platform ecosystem.
          </p>

          {editingGlobal ? (
            <div className="space-y-5 max-w-lg">
              <div>
                <Label htmlFor="fullName" className="text-foreground/80 mb-2 block">Full Name</Label>
                <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} className="bg-background/80 border-border/60 focus:border-primary" />
              </div>
              <div>
                <Label htmlFor="phone" className="text-foreground/80 mb-2 block">Phone</Label>
                <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="bg-background/80 border-border/60 focus:border-primary" />
              </div>
              <div>
                <Label htmlFor="location" className="text-foreground/80 mb-2 block">Location</Label>
                <Input id="location" value={location} onChange={e => setLocation(e.target.value)} placeholder="City, Country" className="bg-background/80 border-border/60 focus:border-primary" />
              </div>
              <div className="flex gap-3 pt-2">
                <Button onClick={handleSaveGlobal} disabled={savingGlobal} className="bg-primary text-primary-foreground">
                  <Save className="mr-2 h-4 w-4" /> {savingGlobal ? "Saving..." : "Save"}
                </Button>
                <Button variant="outline" onClick={() => setEditingGlobal(false)}>
                  <X className="mr-2 h-4 w-4" /> Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-w-lg">
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-muted-foreground">Email</span>
                <span className="text-foreground font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-muted-foreground">Full Name</span>
                <span className="text-foreground font-medium">{profile?.fullName || "Not set"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-muted-foreground">Phone</span>
                <span className="text-foreground font-medium">{profile?.phone || "Not set"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-muted-foreground">Location</span>
                <span className="text-foreground font-medium">{profile?.location || "Not set"}</span>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-3xl p-8 border border-border shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">My Profiles</h2>
            <Button onClick={() => setShowNewProfile(true)} className="bg-primary text-primary-foreground">
              <Plus className="mr-2 h-4 w-4" /> Add Profile
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            You can have multiple profiles &mdash; e.g. &quot;Student of Technology&quot; and &quot;Student of Business&quot; are two separate student profiles.
          </p>

          {showNewProfile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-muted/30 rounded-2xl p-6 mb-6 border border-border"
            >
              <h3 className="font-semibold text-foreground mb-4">Create New Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-foreground/80">Profile Type</Label>
                  <Select value={newProfileTypeId} onValueChange={setNewProfileTypeId}>
                    <SelectTrigger className="bg-background/80 border-border/60 focus:ring-primary focus:border-primary">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border/20">
                      {PROFILE_TYPE_OPTIONS.map(opt => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/80">Title</Label>
                  <Input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Student of AI & ML" className="bg-background/80 border-border/60" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/80">Organization</Label>
                  <Input value={newOrg} onChange={e => setNewOrg(e.target.value)} placeholder="Company, school, fund..." className="bg-background/80 border-border/60" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-foreground/80">Bio</Label>
                  <Textarea value={newBio} onChange={e => setNewBio(e.target.value)} placeholder="Tell us about this role..." rows={3} className="bg-background/80 border-border/60" />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button onClick={handleCreateProfile} disabled={creatingProfile} className="bg-primary text-primary-foreground">
                  {creatingProfile ? "Creating..." : "Create Profile"}
                </Button>
                <Button variant="outline" onClick={() => setShowNewProfile(false)}>Cancel</Button>
              </div>
            </motion.div>
          )}

          {profilesLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading profiles...</div>
          ) : userProfiles.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No profiles yet. Click &quot;Add Profile&quot; to create your first one.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userProfiles.map((p, i) => {
                const typeSlug = (p as any).profile_type?.slug || "";
                const Icon = TYPE_ICONS[typeSlug] || User;
                const colorClass = TYPE_COLORS[typeSlug] || "bg-muted text-muted-foreground";
                const isEditing = editingId === p.id;

                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border border-border rounded-2xl p-6"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <Input value={editTitle} onChange={e => setEditTitle(e.target.value)} placeholder="Title" />
                        <Input value={editOrg} onChange={e => setEditOrg(e.target.value)} placeholder="Organization" />
                        <Textarea value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Bio" rows={2} />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleUpdateUserProfile(p.id)} className="bg-primary text-primary-foreground">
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
                              <h3 className="font-semibold text-foreground">{p.title}</h3>
                              {p.isPrimary && (
                                <span className="text-xs bg-primary/20 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full font-medium">Primary</span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground/80 capitalize">{(p as any).profile_type?.label || "Unknown type"}</p>
                            {p.organization && <p className="text-sm text-foreground/70 mt-1">{p.organization}</p>}
                            {p.bio && <p className="text-sm text-muted-foreground mt-2 italic leading-relaxed">{p.bio}</p>}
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

        {otherAppProfiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm mt-8 opacity-80"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Profiles from other platforms</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              These profiles were created on other apps in our ecosystem.
            </p>

            <div className="space-y-4">
              {otherAppProfiles.map((p, i) => {
                const typeSlug = (p as any).profile_type?.slug || "";
                const Icon = TYPE_ICONS[typeSlug] || User;
                const colorClass = TYPE_COLORS[typeSlug] || "bg-muted text-muted-foreground";

                return (
                  <div
                    key={p.id}
                    className="border border-border rounded-2xl p-6 bg-muted/20"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${colorClass}`}>
                          <Icon size={20} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{p.title}</h3>
                            <span className="text-[10px] bg-primary/20 text-primary-foreground border border-primary/20 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {p.app?.name || p.app?.slug || "Other App"}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground/80 capitalize">{(p as any).profile_type?.label || "Unknown type"}</p>
                          {p.organization && <p className="text-sm text-foreground/70 mt-1">{p.organization}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
