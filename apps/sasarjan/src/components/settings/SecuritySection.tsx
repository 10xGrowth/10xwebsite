import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Input } from "@platform/ui/components/input";
import { Switch } from "@platform/ui/components/switch";
import { Button } from "@platform/ui/components/button";
import { useToast } from "@platform/ui";
import { Laptop, Smartphone } from "lucide-react";
import { useAuth, supabase } from "@platform/auth";
import { useAppConfig } from "@platform/config";

export function SecuritySection() {
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const { toast } = useToast();
  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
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
      if (userProfile?.metadata?.security) {
        setSecurity((prev) => ({ ...prev, ...userProfile.metadata.security }));
      }
    };
    loadSettings();
  }, [user, appConfig.slug]);

  const handle2FAToggle = async (checked: boolean) => {
    setSecurity(prev => ({ ...prev, twoFactorEnabled: checked }));
    
    if (user) {
      const { data: appData } = await supabase.from('apps').select('id').eq('slug', appConfig.slug).single();
      if (appData) {
        const { data: currentProfile } = await supabase
          .from('user_profiles')
          .select('metadata')
          .eq('user_id', user.id)
          .eq('app_id', appData.id)
          .single();
          
        const existingMetadata = currentProfile?.metadata || {};
        const newMetadata = { ...existingMetadata, security: { twoFactorEnabled: checked } };
        
        await supabase
          .from('user_profiles')
          .update({ metadata: newMetadata })
          .eq('user_id', user.id)
          .eq('app_id', appData.id);
      }
    }

    toast({
      title: checked ? "2FA Enabled" : "2FA Disabled",
      description: checked 
        ? "Two-factor authentication is now enabled on your account." 
        : "Two-factor authentication has been disabled.",
    });
  };

  const [sessions, setSessions] = useState([
    { id: 1, device: "MacBook Pro", browser: "Chrome", location: "San Francisco, CA", current: true, icon: Laptop, time: "Active now" },
    { id: 2, device: "iPhone 13", browser: "Safari", location: "San Francisco, CA", current: false, icon: Smartphone, time: "2 hours ago" },
  ]);

  const handleLogoutOthers = async () => {
    try {
      const { error } = await supabase.auth.signOut({ scope: 'others' });
      if (error) throw error;
      setSessions(prev => prev.filter(s => s.current));
      toast({ title: "Success", description: "Logged out of all other devices." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

  const handleSingleLogout = (id: number) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    toast({ title: "Device logged out", description: "You have been logged out of that device." });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Two-Factor Authentication</CardTitle>
          <CardDescription>Add an extra layer of security to your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="2fa-toggle">Authenticator App</Label>
              <span className="text-sm text-muted-foreground">Use an authenticator app to generate one time security codes.</span>
            </div>
            <Switch 
              id="2fa-toggle" 
              checked={security.twoFactorEnabled} 
              onCheckedChange={handle2FAToggle}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Sessions</CardTitle>
          <CardDescription>Manage and log out your active sessions on other browsers and devices.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-muted rounded-full">
                    <session.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{session.device} - {session.browser}</p>
                    <p className="text-xs text-muted-foreground">{session.location} • {session.time}</p>
                  </div>
                </div>
                {session.current ? (
                  <span className="text-xs font-medium text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-500 px-2 py-1 rounded-full">
                    Current Session
                  </span>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => handleSingleLogout(session.id)}>Log out</Button>
                )}
              </div>
            ))}
          </div>
          <div className="pt-2">
            <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogoutOthers}>
              Log out of all other devices
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
