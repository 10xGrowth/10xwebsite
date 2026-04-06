import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@platform/ui/components/card";
import { Button } from "@platform/ui/components/button";
import { useToast } from "@platform/ui";
import { Bell, ShieldCheck, BellOff, Loader2 } from "lucide-react";

export function NotificationsSection() {
  const { toast } = useToast();
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!("Notification" in window)) {
      toast({
        variant: "destructive",
        title: "Not Supported",
        description: "This browser does not support desktop notifications.",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === "granted") {
        toast({
          title: "Permission Granted",
          description: "You will now receive desktop notifications.",
        });
      } else if (result === "denied") {
        toast({
          variant: "destructive",
          title: "Permission Denied",
          description: "You have blocked notifications. Please enable them in your browser settings.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to request notification permission.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-2xl">Browser Notifications</CardTitle>
          <CardDescription>
            Enable desktop notifications to stay updated even when you're not looking at the app.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="bg-muted/50 rounded-3xl p-8 border border-border">
            <div className="flex flex-col items-center text-center space-y-4 max-w-md mx-auto">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                {permission === "granted" ? (
                  <ShieldCheck size={40} />
                ) : permission === "denied" ? (
                  <BellOff size={40} />
                ) : (
                  <Bell size={40} />
                )}
              </div>
              
              <h3 className="text-xl font-bold">
                {permission === "granted" 
                  ? "Notifications Enabled" 
                  : permission === "denied" 
                  ? "Notifications Blocked" 
                  : "Stay Connected"}
              </h3>
              
              <p className="text-muted-foreground">
                {permission === "granted"
                  ? "You have already granted permission for desktop notifications. You'll receive alerts for important activities."
                  : permission === "denied"
                  ? "You've denied notification access. To receive updates, you'll need to reset permissions in your browser's site settings."
                  : "Get real-time updates about likes, comments, and messages delivered straight to your desktop."}
              </p>

              {permission === "default" && (
                <Button 
                  size="lg" 
                  className="rounded-xl px-8 h-12 text-base font-semibold transition-all hover:scale-105 active:scale-95"
                  onClick={requestPermission}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Bell className="mr-2 h-5 w-5" />
                  )}
                  Enable Desktop Notifications
                </Button>
              )}

              {permission === "granted" && (
                <div className="flex items-center gap-2 text-green-600 font-medium bg-green-50 px-4 py-2 rounded-full border border-green-100">
                  <ShieldCheck size={18} />
                  Active on this browser
                </div>
              )}

              {permission === "denied" && (
                <div className="text-sm p-4 bg-destructive/10 border border-destructive/20 rounded-2xl text-destructive-foreground font-medium">
                  Please click the lock icon in your browser address bar to reset notification permissions.
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

