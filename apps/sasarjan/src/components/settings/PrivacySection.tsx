import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Switch } from "@platform/ui/components/switch";
import { Button } from "@platform/ui/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast } from "@platform/ui";
import { useAuth, supabase } from "@platform/auth";
import { useAppConfig } from "@platform/config";
import { useEffect } from "react";

export function PrivacySection() {
  const { toast } = useToast();
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const [privacy, setPrivacy] = useState({
    visibility: "Public",
    messagingAccess: "Connections",
    showActivityStatus: true,
  });

  useEffect(() => {
    const loadSettings = async () => {
      if (!user) return;
      
      const { data: appData } = await supabase.from('apps').select('id').eq('slug', appConfig.slug).single();
      if (!appData) return;
      
      const { data: userProfile } = await supabase
        .from('user_profiles')
        .select('metadata')
        .eq('user_id', user.id)
        .eq('app_id', appData.id)
        .single();
        
      if (userProfile?.metadata?.privacy) {
        setPrivacy((prev) => ({ ...prev, ...userProfile.metadata.privacy }));
      }
    };
    loadSettings();
  }, [user, appConfig.slug]);

  const handleSave = async () => {
    if (!user) return;
    try {
      const { data: appData } = await supabase.from('apps').select('id').eq('slug', appConfig.slug).single();
      if (!appData) throw new Error("App not found");
      
      const { data: currentProfile } = await supabase
        .from('user_profiles')
        .select('metadata')
        .eq('user_id', user.id)
        .eq('app_id', appData.id)
        .single();
        
      const existingMetadata = currentProfile?.metadata || {};
      const newMetadata = { ...existingMetadata, privacy };
      
      const { error } = await supabase
        .from('user_profiles')
        .update({ metadata: newMetadata })
        .eq('user_id', user.id)
        .eq('app_id', appData.id);
        
      if (error) throw error;
      
      toast({
        title: "Settings saved",
        description: "Your privacy settings have been updated.",
      });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Privacy</CardTitle>
          <CardDescription>Manage who can see your profile and activity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Profile Visibility</Label>
              <Select 
                value={privacy.visibility} 
                onValueChange={(val) => setPrivacy({...privacy, visibility: val})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Public">Public (Everyone)</SelectItem>
                  <SelectItem value="Connections">Connections Only</SelectItem>
                  <SelectItem value="Private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Who can message you</Label>
              <Select 
                value={privacy.messagingAccess} 
                onValueChange={(val) => setPrivacy({...privacy, messagingAccess: val})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select access" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Everyone">Everyone</SelectItem>
                  <SelectItem value="Connections">Connections Only</SelectItem>
                  <SelectItem value="None">No One</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex items-center justify-between space-x-2 pt-4 border-t">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="activity-status">Activity Status</Label>
              <span className="text-sm text-muted-foreground">Show others when you are actively using the application.</span>
            </div>
            <Switch 
              id="activity-status" 
              checked={privacy.showActivityStatus} 
              onCheckedChange={(checked) => setPrivacy({...privacy, showActivityStatus: checked})}
            />
          </div>
          
          <div className="pt-2">
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
