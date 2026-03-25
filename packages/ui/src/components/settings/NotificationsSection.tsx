import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Label } from "../label";
import { Switch } from "../switch";

export function NotificationsSection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>Choose what types of emails you would like to receive.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="marketing-emails">Marketing Emails</Label>
              <span className="text-sm text-muted-foreground">Receive emails about new products, features, and more.</span>
            </div>
            <Switch id="marketing-emails" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="security-emails">Security Emails</Label>
              <span className="text-sm text-muted-foreground">Receive emails about your account activity and security.</span>
            </div>
            <Switch id="security-emails" defaultChecked disabled />
          </div>
          
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="social-emails">Social Updates</Label>
              <span className="text-sm text-muted-foreground">Receive emails when someone interacts with your posts.</span>
            </div>
            <Switch id="social-emails" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Push Notifications</CardTitle>
          <CardDescription>Manage your mobile and browser push notification settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="push-all">Allow Push Notifications</Label>
              <span className="text-sm text-muted-foreground">Enable or disable all push notifications on this device.</span>
            </div>
            <Switch id="push-all" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
