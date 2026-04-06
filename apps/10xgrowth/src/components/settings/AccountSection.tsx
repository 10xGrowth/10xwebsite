import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Input } from "@platform/ui/components/input";
import { Button } from "@platform/ui/components/button";
import { Avatar, AvatarFallback, AvatarImage } from "@platform/ui/components/avatar";
import { useToast } from "@platform/ui";
import { useAuth, supabase } from "@platform/auth";
import { useAppConfig } from "@platform/config";
import { Loader2, Camera } from "lucide-react";

export function AccountSection() {
  const { toast } = useToast();
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
            name: globalData.full_name || "",
            avatarUrl: globalData.avatar_url || ""
          }));
        }
      }
    };
    loadData();
    return () => { isMounted = false };
  }, [user]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    
    // Validate file size (2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({ variant: "destructive", title: "File too large", description: "Maximum image size is 2MB." });
      return;
    }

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
      toast({ title: "Avatar updated", description: "Your profile picture has been updated." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Upload failed", description: err.message });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const { error } = await supabase.from('global_profiles').update({ full_name: formData.name }).eq('id', user.id);
      if (error) throw error;

      toast({
        title: "Settings saved",
        description: "Your account information has been updated.",
      });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-2xl">Account Information</CardTitle>
        <CardDescription>Update your personal details and how others see you.</CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-4 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 bg-muted/30 p-8 rounded-3xl border border-border">
          <div className="relative group">
            <Avatar className="h-24 w-24 border-2 border-background shadow-sm">
              <AvatarImage src={formData.avatarUrl} alt={formData.name} />
              <AvatarFallback className="text-xl font-bold bg-primary/10 text-primary">
                {formData.name?.charAt(0) || user?.email?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              {isUploading ? <Loader2 className="h-6 w-6 animate-spin text-white" /> : <Camera className="h-6 w-6 text-white" />}
            </button>
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
          </div>
          
          <div className="space-y-1 flex-1">
            <h4 className="font-bold text-lg">Profile Picture</h4>
            <p className="text-sm text-muted-foreground mb-4">Click the icon to upload a new avatar. JPG, GIF or PNG. Max size 2MB.</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl" onClick={() => fileInputRef.current?.click()}>
                Upload New
              </Button>
              {formData.avatarUrl && (
                 <Button variant="ghost" size="sm" className="rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10">
                   Remove
                 </Button>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-semibold ml-1">Full Name</Label>
            <Input 
              id="name" 
              placeholder="Your full name" 
              className="h-12 rounded-xl bg-background border-border"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold ml-1">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              disabled
              className="h-12 rounded-xl bg-muted/50 border-border cursor-not-allowed opacity-70" 
              value={formData.email}
            />
            <p className="text-[10px] text-muted-foreground ml-1">Email cannot be changed directly. Contact support for help.</p>
          </div>
        </div>
        
        <div className="pt-4 flex justify-end">
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            className="rounded-xl px-8 h-12 font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
          >
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
