import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Label } from "../label";
import { Input } from "../input";
import { Switch } from "../switch";
import { Button } from "../button";
import { useToast } from "../../use-toast";
import { Laptop, Smartphone } from "lucide-react";

export function SecuritySection() {
  const { toast } = useToast();
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: false,
  });

  const handlePasswordSave = () => {
    if (security.newPassword !== security.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Password Updated",
      description: "Your password has been changed successfully.",
    });
    console.log("Password updated");
  };

  const handle2FAToggle = (checked: boolean) => {
    setSecurity(prev => ({ ...prev, twoFactorEnabled: checked }));
    toast({
      title: checked ? "2FA Enabled" : "2FA Disabled",
      description: checked 
        ? "Two-factor authentication is now enabled on your account." 
        : "Two-factor authentication has been disabled.",
    });
  };

  const mockSessions = [
    { id: 1, device: "MacBook Pro", browser: "Chrome", location: "San Francisco, CA", current: true, icon: Laptop, time: "Active now" },
    { id: 2, device: "iPhone 13", browser: "Safari", location: "San Francisco, CA", current: false, icon: Smartphone, time: "2 hours ago" },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
          <CardDescription>Ensure your account is using a long, random password to stay secure.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 max-w-sm">
            <Label htmlFor="current-password">Current Password</Label>
            <Input 
              id="current-password" 
              type="password" 
              value={security.currentPassword}
              onChange={(e) => setSecurity({...security, currentPassword: e.target.value})}
            />
          </div>
          <div className="space-y-2 max-w-sm">
            <Label htmlFor="new-password">New Password</Label>
            <Input 
              id="new-password" 
              type="password" 
              value={security.newPassword}
              onChange={(e) => setSecurity({...security, newPassword: e.target.value})}
            />
          </div>
          <div className="space-y-2 max-w-sm">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input 
              id="confirm-password" 
              type="password" 
              value={security.confirmPassword}
              onChange={(e) => setSecurity({...security, confirmPassword: e.target.value})}
            />
          </div>
          <Button onClick={handlePasswordSave}>Update Password</Button>
        </CardContent>
      </Card>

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
            {mockSessions.map((session) => (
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
                  <Button variant="outline" size="sm">Log out</Button>
                )}
              </div>
            ))}
          </div>
          <div className="pt-2">
            <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
              Log out of all other devices
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
