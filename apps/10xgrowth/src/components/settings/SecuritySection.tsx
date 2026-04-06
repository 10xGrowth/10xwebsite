import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Label } from "@platform/ui/components/label";
import { Input } from "@platform/ui/components/input";
import { Button } from "@platform/ui/components/button";
import { useToast } from "@platform/ui";
import { supabase } from "@platform/auth";
import { Shield, Key, Loader2, RefreshCw } from "lucide-react";

export function SecuritySection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: ""
  });

  const handleUpdatePassword = async () => {
    if (!passwords.newPassword || passwords.newPassword !== passwords.confirmPassword) {
      toast({ variant: "destructive", title: "Passwords mismatch", description: "Please ensure both passwords match." });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwords.newPassword
      });
      if (error) throw error;
      
      toast({ title: "Password updated", description: "Successfully changed your login password." });
      setPasswords({ newPassword: "", confirmPassword: "" });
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
          <CardTitle className="text-2xl flex items-center gap-3">
             Security Settings
          </CardTitle>
          <CardDescription>Manage your security preferences and protection.</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pt-4 space-y-8">
          <div className="bg-muted/30 p-8 rounded-3xl border border-border flex flex-col md:flex-row gap-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
               <Shield size={32} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-lg">Two-Factor Authentication</h4>
              <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security to your account. (Coming soon)</p>
              <Button variant="outline" size="sm" disabled className="rounded-xl">
                 Enable 2FA
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-muted rounded-lg"><Key size={18} /></div>
              <h4 className="font-bold">Update Password</h4>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 max-w-2xl">
              <div className="space-y-2">
                <Label htmlFor="new-pass" className="text-sm font-semibold ml-1">New Password</Label>
                <Input 
                  id="new-pass" 
                  type="password" 
                  autoComplete="new-password"
                  className="h-12 rounded-xl bg-background border-border focus:ring-primary/20"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-pass" className="text-sm font-semibold ml-1">Confirm New Password</Label>
                <Input 
                  id="confirm-pass" 
                  type="password" 
                  autoComplete="new-password"
                  className="h-12 rounded-xl bg-background border-border focus:ring-primary/20"
                  value={passwords.confirmPassword}
                  onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                />
              </div>
            </div>
            
            <Button 
              onClick={handleUpdatePassword} 
              disabled={loading || !passwords.newPassword}
              className="rounded-xl px-8 h-12 font-semibold shadow-lg shadow-primary/20 flex items-center gap-2 group"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180 duration-500" />}
              Update Account Password
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
