'use client';

import { useState } from "react";
import { 
  User, 
  Plus, 
  MoreVertical, 
  Trash2, 
  Check, 
  Loader2, 
  Briefcase, 
  GraduationCap, 
  TrendingUp, 
  Users,
  Star
} from "lucide-react";
import { cn, useToast } from "@platform/ui";
import { Button } from "@platform/ui/components/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@platform/ui/components/card";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@platform/ui/components/dialog";
import { Input } from "@platform/ui/components/input";
import { Label } from "@platform/ui/components/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@platform/ui/components/select";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@platform/ui/components/dropdown-menu";
import { Badge } from "@platform/ui/components/badge";
import { useUserProfiles, useProfileTypes } from "./use-profile";
import { useWallet } from "./use-wallet";

const TYPE_ICONS: Record<string, any> = {
  student: GraduationCap,
  entrepreneur: Briefcase,
  investor: TrendingUp,
  professional: Users,
};

export function ProfileManager() {
  const { toast } = useToast();
  const { profiles, loading, activeProfile, setActiveProfileId, createProfile, deleteProfile, updateProfile } = useUserProfiles();
  const { types, loading: typesLoading } = useProfileTypes();
  const { wallet, loading: walletLoading } = useWallet();
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newProfile, setNewProfile] = useState({
    title: "",
    profileTypeId: "",
    organization: ""
  });

  const handleCreate = async () => {
    if (!newProfile.title || !newProfile.profileTypeId) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please provide a title and type." });
      return;
    }

    setIsSubmitting(true);
    const { error } = await createProfile({
      title: newProfile.title,
      profileTypeId: newProfile.profileTypeId,
      organization: newProfile.organization || undefined,
    });
    setIsSubmitting(false);

    if (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } else {
      toast({ title: "Profile created", description: "Your new profile is ready to use." });
      setIsCreateOpen(false);
      setNewProfile({ title: "", profileTypeId: "", organization: "" });
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete the "${title}" profile?`)) {
      const { error } = await deleteProfile(id);
      if (error) {
        toast({ variant: "destructive", title: "Error", description: error.message });
      } else {
        toast({ title: "Profile deleted", description: "The profile has been removed." });
      }
    }
  };

  const handleSetPrimary = async (id: string) => {
    const { error } = await updateProfile(id, { isPrimary: true });
    if (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } else {
      toast({ title: "Primary profile updated", description: "This is now your default profile for this app." });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-muted/30 p-6 rounded-3xl border border-border">
        <div>
          <h3 className="text-xl font-bold text-foreground">My Profiles</h3>
          <p className="text-sm text-muted-foreground">Manage your different professional identities in this app.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-background px-4 py-2 rounded-xl border border-border">
            <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground font-bold uppercase leading-none mb-1">Available Credits</span>
              <span className="text-lg font-bold leading-none">
                {walletLoading ? "..." : wallet?.balance ?? 0}
              </span>
            </div>
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl gap-2">
              <Plus className="w-4 h-4" /> Add Profile
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Profile</DialogTitle>
              <DialogDescription>
                Add a new professional identity. Profile creation may consume credits.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Profile Title</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. Student of Innovation (Stanford)" 
                  value={newProfile.title}
                  onChange={(e) => setNewProfile({...newProfile, title: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Profile Type</Label>
                <Select 
                  value={newProfile.profileTypeId} 
                  onValueChange={(val) => setNewProfile({...newProfile, profileTypeId: val})}
                >
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="org">Organization (Optional)</Label>
                <Input 
                  id="org" 
                  placeholder="e.g. Stanford University" 
                  value={newProfile.organization}
                  onChange={(e) => setNewProfile({...newProfile, organization: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setIsCreateOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button onClick={handleCreate} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Profile"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>

      <div className="grid gap-4">
        {profiles.map((profile) => {
          const Icon = TYPE_ICONS[profile.profile_type?.slug] || User;
          const isActive = activeProfile?.id === profile.id;
          const isPrimary = profile.isPrimary;

          return (
            <Card key={profile.id} className={cn(
              "overflow-hidden transition-all border-2",
              isActive ? "border-primary shadow-md" : "border-border hover:border-muted-foreground/20"
            )}>
              <CardContent className="p-0">
                <div className="flex items-center p-6 gap-6">
                  <div className={cn(
                    "p-4 rounded-2xl",
                    isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  )}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-lg">{profile.title}</h4>
                      {isPrimary && (
                        <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 gap-1 rounded-lg">
                          <Star className="w-3 h-3 fill-current" /> Primary
                        </Badge>
                      )}
                      {isActive && (
                        <Badge variant="default" className="rounded-lg">Active Now</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{profile.profile_type?.label}</span>
                      {profile.organization && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                          <span>{profile.organization}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!isActive && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setActiveProfileId(profile.id)}
                        className="rounded-lg h-9"
                      >
                        Switch to
                      </Button>
                    )}
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {!isPrimary && (
                          <DropdownMenuItem onClick={() => handleSetPrimary(profile.id)} className="cursor-pointer">
                            <Star className="w-4 h-4 mr-2" /> Make Primary
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          className="text-destructive focus:text-destructive cursor-pointer"
                          onClick={() => handleDelete(profile.id, profile.title)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Delete Profile
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {profiles.length === 0 && (
          <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
            <User className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h4 className="text-lg font-medium text-foreground">No profiles found</h4>
            <p className="text-muted-foreground">You haven't created any profiles for this app yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
