import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Button } from "@platform/ui/components/button";

export function BillingSection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Billing & Subscription</CardTitle>
          <CardDescription>Manage your billing information and view your invoices.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center justify-center p-6 text-center border rounded-lg bg-muted/50 border-dashed">
            <h3 className="text-lg font-medium">No Active Subscription</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm">
              You are currently on the free plan. Upgrade to access premium features.
            </p>
            <Button className="mt-4" disabled>Coming Soon</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
