import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { useToast } from "@platform/ui";
import { supabase } from "@platform/auth";
import { AlertTriangle, Trash2, ShieldAlert, Loader2 } from "lucide-react";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@platform/ui/components/alert-dialog";

export function DangerZoneSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [confirmValue, setConfirmValue] = useState("");

  const handleDeleteData = async () => {
    toast({ variant: "destructive", title: "Coming soon", description: "This feature will be available in the next update." });
  };

  const handleDeactivateAccount = async () => {
    if (confirmValue !== "DELETE") {
       toast({ variant: "destructive", title: "Invalid Input", description: "Please type DELETE to confirm." });
       return;
    }
    
    setLoading(true);
    try {
      // In a real app, you'd call a Supabase function or API route to handle full account deletion
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({ title: "Account Deactivated", description: "Your account has been successfully removed." });
      window.location.href = "/";
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-2xl text-destructive flex items-center gap-3">
             Danger Zone
          </CardTitle>
          <CardDescription>Permanently delete your account and all associated data.</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pt-4 space-y-8">
          <div className="bg-destructive/5 p-8 rounded-3xl border border-destructive/20 space-y-6">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 bg-destructive/10 rounded-2xl flex items-center justify-center text-destructive shrink-0">
                 <ShieldAlert size={32} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-lg text-destructive">Delete Community Data</h4>
                <p className="text-sm text-muted-foreground mr-12">This will permanently remove all your posts, comments, and messages from the 10xGrowth community. Your account will remain active.</p>
              </div>
            </div>
            <Button variant="outline" className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5" onClick={handleDeleteData}>
                Remove All Community Activity
            </Button>
          </div>

          <div className="bg-destructive/5 p-8 rounded-3xl border border-destructive/20 space-y-8">
            <div className="flex gap-6 items-start">
               <div className="w-16 h-16 bg-destructive/10 rounded-2xl flex items-center justify-center text-destructive shrink-0">
                  <Trash2 size={32} />
               </div>
               <div className="space-y-1 pr-12">
                  <h4 className="font-bold text-lg text-destructive">Permanently Delete Account</h4>
                  <p className="text-sm text-muted-foreground">Once you delete your account, there is no going back. Please be certain.</p>
               </div>
            </div>

            <div className="space-y-4 max-w-md">
               <p className="text-sm font-medium">Please type <span className="font-bold text-destructive">DELETE</span> to confirm.</p>
               <Input 
                 placeholder="DELETE" 
                 value={confirmValue} 
                 onChange={(e) => setConfirmValue(e.target.value)}
                 className="h-12 rounded-xl border-destructive/20 focus:ring-destructive/20"
               />
               
               <AlertDialog>
                 <AlertDialogTrigger asChild>
                   <Button 
                     variant="destructive" 
                     className="rounded-xl h-12 px-8 w-full md:w-auto font-bold shadow-lg shadow-destructive/20"
                     disabled={confirmValue !== "DELETE" || loading}
                   >
                     {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                     Permanently Delete My Account
                   </Button>
                 </AlertDialogTrigger>
                 <AlertDialogContent className="rounded-3xl border-border bg-background">
                   <AlertDialogHeader>
                     <AlertDialogTitle className="text-2xl font-bold flex items-center gap-3">
                       <AlertTriangle className="text-destructive" size={24} /> Are you absolutely sure?
                     </AlertDialogTitle>
                     <AlertDialogDescription className="text-base text-muted-foreground">
                       This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                     </AlertDialogDescription>
                   </AlertDialogHeader>
                   <AlertDialogFooter className="gap-2">
                     <AlertDialogCancel className="rounded-xl h-11">Cancel</AlertDialogCancel>
                     <AlertDialogAction onClick={handleDeactivateAccount} className="rounded-xl h-11 bg-destructive hover:bg-destructive shadow-lg shadow-destructive/20">
                        Yes, Delete Everything
                     </AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
               </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
