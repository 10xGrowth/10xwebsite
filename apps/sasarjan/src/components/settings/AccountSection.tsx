import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Input } from "@platform/ui/components/input";
import { Button } from "@platform/ui/components/button";
import { Avatar, AvatarFallback, AvatarImage } from "@platform/ui/components/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast } from "@platform/ui";
import { useAuth, supabase, useGlobalProfile } from "@platform/auth";
import { useEffect, useRef } from "react";

export function AccountSection() {
  const { toast } = useToast();
  const { user } = useAuth();
  const { profile, updateProfile, loading: profileLoading } = useGlobalProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const hasInitializedRef = useRef(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Student",
    activeProfile: "Global",
    avatarUrl: ""
  });

  // Sync formData with profile data when it loads for the first time
  useEffect(() => {
    if (user && profile && !hasInitializedRef.current) {
      setFormData(prev => ({ 
        ...prev, 
        email: user.email || "",
        name: profile.fullName || user.user_metadata?.full_name || user.user_metadata?.name || "",
        avatarUrl: profile.avatarUrl || user.user_metadata?.avatar_url || user.user_metadata?.picture || ""
      }));
      hasInitializedRef.current = true;
    } else if (user && !profile && !hasInitializedRef.current) {
      // Fallback to user metadata if profile hasn't loaded yet
      setFormData(prev => ({ 
        ...prev, 
        email: user.email || "",
        name: user.user_metadata?.full_name || user.user_metadata?.name || "",
        avatarUrl: user.user_metadata?.avatar_url || user.user_metadata?.picture || ""
      }));
    }
  }, [user, profile]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setIsUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const path = `avatars/${user.id}/${Math.random().toString(36).slice(2)}-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from('community').upload(path, file);
      if (uploadError) throw uploadError;
      
      const { data } = supabase.storage.from('community').getPublicUrl(path);
      const url = data.publicUrl;
      
      const { error: updateError } = await updateProfile({ avatarUrl: url }) ?? {};
      if (updateError) throw updateError;
      
      setFormData(prev => ({ ...prev, avatarUrl: url }));
      toast({ title: "Avatar updated", description: "Your avatar has been updated successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Upload failed", description: err.message });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    if (!user || isSaving) return;
    setIsSaving(true);
    try {
      // 1. Update Auth Metadata (for immediate UI update in UserMenu)
      const { error: authError } = await supabase.auth.updateUser({
        data: { full_name: formData.name, name: formData.name }
      });
      if (authError) console.error("Auth update error:", authError);

      // 2. Update Global Profile (for database record)
      const { error: profileError } = await updateProfile({ fullName: formData.name }) ?? {};
      if (profileError) throw profileError;
      
      toast({
        title: "Settings saved",
        description: "Your account settings have been updated.",
      });
    } catch (err: any) {
      console.error("Save error:", err);
      toast({ 
        variant: "destructive", 
        title: "Error saving settings", 
        description: err.message || "An unexpected error occurred. Please try again." 
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (profileLoading && !formData.name) {
    return <div className="flex items-center justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Update your personal details and active profile.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={formData.avatarUrl} alt="Profile" className="object-cover" />
              <AvatarFallback className="text-xl">{formData.name ? formData.name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                {isUploading ? "Uploading..." : "Change Avatar"}
              </Button>
              <p className="text-sm text-muted-foreground">JPG, GIF or PNG. Max size of 2MB.</p>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                placeholder="Enter your full name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="user@example.com" 
                value={formData.email}
                disabled
                className="bg-muted/50"
              />
              <p className="text-xs text-muted-foreground">Email cannot be changed here.</p>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={formData.role} onValueChange={(val) => setFormData({...formData, role: val})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Student">Student</SelectItem>
                  <SelectItem value="Entrepreneur">Entrepreneur</SelectItem>
                  <SelectItem value="Mentor">Mentor</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Active Profile</Label>
              <Select value={formData.activeProfile} onValueChange={(val) => setFormData({...formData, activeProfile: val})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select active profile" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Global">Global</SelectItem>
                  <SelectItem value="Specific">Specific</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button onClick={handleSave} className="w-full sm:w-auto" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
