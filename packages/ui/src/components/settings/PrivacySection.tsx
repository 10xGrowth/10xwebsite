import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Label } from "../label";
import { Switch } from "../switch";
import { RadioGroup, RadioGroupItem } from "../radio-group";

export function PrivacySection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Visibility</CardTitle>
          <CardDescription>Control who can see your profile and activity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup defaultValue="public" className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="public" id="public" />
              <Label htmlFor="public">Public (Everyone can see your profile)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="friends" id="friends" />
              <Label htmlFor="friends">Friends only</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="private" id="private" />
              <Label htmlFor="private">Private (Only you can see your profile)</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Usage</CardTitle>
          <CardDescription>Manage how we use your data to personalize your experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="telemetry">Share Analytics</Label>
              <span className="text-sm text-muted-foreground">Help us improve the product by sharing anonymous usage data.</span>
            </div>
            <Switch id="telemetry" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="personalization">Personalized Experience</Label>
              <span className="text-sm text-muted-foreground">Allow us to use your activity to recommend content.</span>
            </div>
            <Switch id="personalization" defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
