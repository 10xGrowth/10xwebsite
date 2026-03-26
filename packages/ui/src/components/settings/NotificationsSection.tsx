import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Label } from "../label";
import { Switch } from "../switch";
import { Button } from "../button";
import { useToast } from "../../use-toast";

export function NotificationsSection() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    messages: true,
    mentions: true,
    channelEmail: true,
    channelInApp: true,
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your notification preferences have been updated.",
    });
    console.log("Notification Settings payload:", notifications);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Activity Notifications</CardTitle>
          <CardDescription>Choose what interactions you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between space-x-2">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="notify-likes">Likes</Label>
                <span className="text-sm text-muted-foreground">Get notified when someone likes your post.</span>
              </div>
              <Switch 
                id="notify-likes" 
                checked={notifications.likes} 
                onCheckedChange={() => handleToggle('likes')}
              />
            </div>
            
            <div className="flex items-center justify-between space-x-2">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="notify-comments">Comments</Label>
                <span className="text-sm text-muted-foreground">Get notified when someone comments on your post.</span>
              </div>
              <Switch 
                id="notify-comments" 
                checked={notifications.comments} 
                onCheckedChange={() => handleToggle('comments')}
              />
            </div>
            
            <div className="flex items-center justify-between space-x-2">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="notify-messages">Messages</Label>
                <span className="text-sm text-muted-foreground">Get notified when you receive a message.</span>
              </div>
              <Switch 
                id="notify-messages" 
                checked={notifications.messages} 
                onCheckedChange={() => handleToggle('messages')}
              />
            </div>

            <div className="flex items-center justify-between space-x-2">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="notify-mentions">Mentions</Label>
                <span className="text-sm text-muted-foreground">Get notified when you are mentioned.</span>
              </div>
              <Switch 
                id="notify-mentions" 
                checked={notifications.mentions} 
                onCheckedChange={() => handleToggle('mentions')}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Manage how you receive your notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="channel-email">Email Notifications</Label>
              <span className="text-sm text-muted-foreground">Receive a daily summary of notifications via email.</span>
            </div>
            <Switch 
              id="channel-email" 
              checked={notifications.channelEmail} 
              onCheckedChange={() => handleToggle('channelEmail')}
            />
          </div>
          
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="channel-inapp">In-App Notifications</Label>
              <span className="text-sm text-muted-foreground">Receive real-time notifications within the app.</span>
            </div>
            <Switch 
              id="channel-inapp" 
              checked={notifications.channelInApp} 
              onCheckedChange={() => handleToggle('channelInApp')}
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
