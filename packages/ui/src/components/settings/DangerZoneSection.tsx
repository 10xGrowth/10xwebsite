import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Button } from "../button";

export function DangerZoneSection() {
  return (
    <div className="space-y-6">
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible and critical actions for your account. Proceed with caution.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 border-b">
            <div className="space-y-1 mb-4 sm:mb-0">
              <h4 className="font-medium text-sm">Log out of all devices</h4>
              <p className="text-sm text-muted-foreground w-full sm:w-[500px]">
                You will be logged out of your account on all devices where you are currently signed in.
              </p>
            </div>
            <Button variant="outline" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              Log out everywhere
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2">
            <div className="space-y-1 mb-4 sm:mb-0">
              <h4 className="font-medium text-sm">Delete Account</h4>
              <p className="text-sm text-muted-foreground w-full sm:w-[500px]">
                Permanently delete your account and all of your content. This action cannot be undone.
              </p>
            </div>
            <Button variant="destructive">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
