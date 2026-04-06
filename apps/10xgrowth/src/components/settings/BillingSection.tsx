import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Button } from "@platform/ui/components/button";
import { Badge } from "@platform/ui/components/badge";
import { CreditCard, Zap, CheckCircle2, Package } from "lucide-react";

export function BillingSection() {
  return (
    <div className="space-y-8">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-2xl">Subscription & Billing</CardTitle>
          <CardDescription>Manage your plan and payment methods.</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pt-4 space-y-8">
          <div className="bg-muted/30 p-8 rounded-3xl border border-border flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div className="flex gap-6 items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                 <Zap size={32} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-xl uppercase">Free Plan</h4>
                  <Badge variant="outline" className="bg-background rounded-lg border-primary/20 text-primary uppercase font-bold text-[10px]">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground max-w-sm">Enjoy basic features for free. Upgrade for more advanced tools and resources.</p>
              </div>
            </div>
            <Button className="rounded-xl h-12 px-8 font-bold shadow-lg shadow-primary/20">Upgrade Now</Button>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-background p-8 rounded-3xl border border-border space-y-6">
               <div className="flex items-center gap-3">
                  <div className="p-3 bg-muted rounded-xl text-muted-foreground"><CreditCard size={20} /></div>
                  <h4 className="font-bold">Payment Methods</h4>
               </div>
               <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Manage cards and other payment methods for your recurring payments.</p>
                  <Button variant="outline" className="rounded-xl h-10 w-full font-semibold">Add Payment Method</Button>
               </div>
            </div>

            <div className="bg-background p-8 rounded-3xl border border-border space-y-6">
               <div className="flex items-center gap-3">
                  <div className="p-3 bg-muted rounded-xl text-muted-foreground"><Package size={20} /></div>
                  <h4 className="font-bold">Billing History</h4>
               </div>
               <div className="space-y-4">
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No billing history found.
                  </div>
                  <Button variant="ghost" className="rounded-xl h-10 w-full hover:bg-muted font-semibold">View All Invoices</Button>
               </div>
            </div>
          </div>
          
          <div className="p-8 rounded-3xl bg-secondary/10 border border-secondary/20 flex gap-6 mt-12">
            <div className="p-4 bg-secondary/20 rounded-2xl text-secondary shrink-0">
               <CheckCircle2 size={24} />
            </div>
            <div className="space-y-2">
               <h4 className="font-bold text-lg">Growth Plan (Special Offer)</h4>
               <p className="text-sm text-muted-foreground">Get unlimited access to David's workshop materials and Karan's Zoho strategy sessions for only $29/mo.</p>
               <Button variant="ghost" className="p-0 h-auto text-secondary font-bold hover:bg-transparent hover:underline">See plan details →</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
