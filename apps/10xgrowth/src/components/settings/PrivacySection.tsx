import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Switch } from "@platform/ui/components/switch";
import { Button } from "@platform/ui/components/button";
import { useToast } from "@platform/ui";
import { Eye, Shield, Lock, Share2 } from "lucide-react";

export function PrivacySection() {
  const { toast } = useToast();
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showEmail: false,
    analyticsEnabled: true,
    shareData: false
  });

  const handleToggle = (key: keyof typeof privacy) => {
    setPrivacy(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    toast({ title: "Privacy settings updated", description: "Your visibility and data preferences have been saved." });
  };

  return (
    <div className="space-y-8">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-2xl">Privacy & Visibility</CardTitle>
          <CardDescription>Control how your profile appears and how your data is used.</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pt-4 space-y-8">
          <div className="bg-muted/30 p-8 rounded-3xl border border-border flex flex-col md:flex-row gap-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
               <Eye size={32} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-lg">Public Profile Visibility</h4>
              <p className="text-sm text-muted-foreground mb-4">When enabled, your profile can be seen by other members of the community.</p>
              <div className="flex items-center space-x-2">
                <Switch id="privacy-public" checked={privacy.profilePublic} onCheckedChange={() => handleToggle('profilePublic')} />
                <Label htmlFor="privacy-public">{privacy.profilePublic ? "Publicly Visible" : "Hidden"}</Label>
              </div>
            </div>
          </div>

          <div className="grid gap-8">
            <div className="flex items-center justify-between p-6 bg-background rounded-2xl border border-border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-xl text-muted-foreground"><Shield size={20} /></div>
                <div className="space-y-1">
                  <h4 className="font-bold">Enhanced Data Protection</h4>
                  <p className="text-sm text-muted-foreground">Enable additional security measures for your personal data.</p>
                </div>
              </div>
              <Switch checked={privacy.analyticsEnabled} onCheckedChange={() => handleToggle('analyticsEnabled')} />
            </div>

            <div className="flex items-center justify-between p-6 bg-background rounded-2xl border border-border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-xl text-muted-foreground"><Lock size={20} /></div>
                <div className="space-y-1">
                  <h4 className="font-bold">Personal Email Visibility</h4>
                  <p className="text-sm text-muted-foreground">Allow others to see your email address on your profile.</p>
                </div>
              </div>
              <Switch checked={privacy.showEmail} onCheckedChange={() => handleToggle('showEmail')} />
            </div>

            <div className="flex items-center justify-between p-6 bg-background rounded-2xl border border-border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-xl text-muted-foreground"><Share2 size={20} /></div>
                <div className="space-y-1">
                  <h4 className="font-bold">Third-party Data Sharing</h4>
                  <p className="text-sm text-muted-foreground">Share anonymized usage data with our partners to improve services.</p>
                </div>
              </div>
              <Switch checked={privacy.shareData} onCheckedChange={() => handleToggle('shareData')} />
            </div>
          </div>
          
          <div className="flex justify-start">
            <Button onClick={handleSave} className="rounded-xl px-10 h-12 font-semibold">
              Save Privacy Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
