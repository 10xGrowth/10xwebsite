import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Button } from "../button";
import { useToast } from "../../use-toast";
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
} from "../alert-dialog";
import { useAuth } from "@platform/auth";
import { LogOut, Trash2 } from "lucide-react";

export function DangerZoneSection() {
  const { toast } = useToast();
  // We use our auth package if we need to actually sign out.
  // const { signOut } = useAuth(); 

  const handleLogout = async () => {
    // await signOut();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out of your account.",
    });
    console.log("Logged out");
    // Optionally redirect: window.location.href = '/login';
  };

  const handleDeleteAccount = () => {
    toast({
      title: "Account Deleted",
      description: "Your account has been deleted.",
      variant: "destructive",
    });
    console.log("Account deleted");
  };

  return (
    <div className="space-y-6">
      <Card className="border-destructive border-opacity-50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible and destructive actions for your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 border-b">
            <div>
              <h4 className="text-sm font-medium">Log out of this device</h4>
              <p className="text-sm text-muted-foreground mt-1">End your current session.</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="shrink-0">
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
            <div>
              <h4 className="text-sm font-medium">Delete Account</h4>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Permanently delete your account and all of your content. This action cannot be undone.
              </p>
            </div>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="shrink-0">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your
                    account and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAccount}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
