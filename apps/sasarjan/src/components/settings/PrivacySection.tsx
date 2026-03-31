import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Switch } from "@platform/ui/components/switch";
import { Button } from "@platform/ui/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast } from "@platform/ui";

export function PrivacySection() {
  const { toast } = useToast();
  const [privacy, setPrivacy] = useState({
    visibility: "Public",
    messagingAccess: "Connections",
    showActivityStatus: true,
  });

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your privacy settings have been updated.",
    });
    console.log("Privacy Settings payload:", privacy);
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
