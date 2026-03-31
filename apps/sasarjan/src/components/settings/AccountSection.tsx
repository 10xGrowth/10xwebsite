import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Input } from "@platform/ui/components/input";
import { Button } from "@platform/ui/components/button";
import { Avatar, AvatarFallback, AvatarImage } from "@platform/ui/components/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast } from "@platform/ui";
import { useAuth, supabase } from "@platform/auth";
import { useEffect, useRef } from "react";
import { useAppConfig } from "@platform/config";

export function AccountSection() {
  const { toast } = useToast();
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: "User Name",
    email: "user@example.com",
    role: "Student",
    activeProfile: "Global",
    avatarUrl: ""
  });

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      if (user) {
        setFormData(prev => ({ ...prev, email: user.email || "" }));
        
        // Fetch global profile
        const { data: globalData } = await supabase.from('global_profiles').select('*').eq('id', user.id).single();
        if (globalData && isMounted) {
          setFormData(prev => ({ 
            ...prev, 
            name: globalData.full_name || prev.name,
            avatarUrl: globalData.avatar_url || prev.avatarUrl
          }));
        }

        // Fetch user profile for app
        const { data: appData } = await supabase.from('apps').select('id').eq('slug', appConfig.slug).single();
        if (appData) {
          const { data: profileData } = await supabase.from('user_profiles').select('metadata, is_primary').eq('user_id', user.id).eq('app_id', appData.id).single();
          if (profileData && isMounted) {
            setFormData(prev => ({
              ...prev,
              role: profileData.metadata?.role || prev.role,
              activeProfile: profileData.is_primary ? "Global" : "Specific"
            }));
          }
        }
      }
    };
    loadData();
    return () => { isMounted = false };
  }, [user, appConfig.slug]);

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
      
      const { error: updateError } = await supabase.from('global_profiles').update({ avatar_url: url }).eq('id', user.id);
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
    if (!user) return;
    try {
      // Update global profile
      const { error: globalError } = await supabase.from('global_profiles').update({ full_name: formData.name }).eq('id', user.id);
      if (globalError) throw globalError;

      // Update user profile
      const { data: appData } = await supabase.from('apps').select('id').eq('slug', appConfig.slug).single();
      if (appData) {
        const { data: currentProfile } = await supabase.from('user_profiles').select('metadata').eq('user_id', user.id).eq('app_id', appData.id).single();
        const existingMetadata = currentProfile?.metadata || {};
        const newMetadata = { ...existingMetadata, role: formData.role };
        
        await supabase.from('user_profiles').update({ 
          metadata: newMetadata,
          is_primary: formData.activeProfile === "Global"
        }).eq('user_id', user.id).eq('app_id', appData.id);
      }

      toast({
        title: "Settings saved",
        description: "Your account settings have been updated.",
      });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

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
              <AvatarImage src={formData.avatarUrl} alt="Profile" />
              <AvatarFallback>{formData.name.charAt(0)}</AvatarFallback>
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
                placeholder="Full Name" 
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
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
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
          
          <Button onClick={handleSave}>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
