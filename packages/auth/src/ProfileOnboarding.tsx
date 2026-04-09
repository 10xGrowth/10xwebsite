'use client';

import { useState } from "react";
import { supabase } from "./supabase";
import { Button } from "@platform/ui/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { Label } from "@platform/ui/components/label";
import { useToast } from "@platform/ui";
import { useAuth } from "./use-auth";
import { useAppConfig } from "@platform/config";
import { Loader2, CheckCircle2, UserCircle } from "lucide-react";
import { PROFILE_TYPE_OPTIONS, getBillingRules } from "./constants";

export function ProfileOnboarding({ onComplete }: { onComplete: () => void }) {
  const { user } = useAuth();
  const { slug: appSlug, name: appName } = useAppConfig();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedrole, setSelectedRole] = useState<string>("");

  const handleComplete = async () => {
    if (!user || !selectedrole) return;
    setLoading(true);

    try {
      // 1. Get app ID from slug
      const { data: app } = await supabase
        .from("apps")
        .select("id")
        .eq("slug", appSlug)
        .single();

      if (!app) throw new Error("App not found");

      // 2. Get profile type ID from slug
      const { data: profileTypeData } = await supabase
        .from("profile_types")
        .select("id")
        .eq("slug", selectedrole)
        .single();

      let profileTypeId = profileTypeData?.id;

      if (!profileTypeId) {
        // Attempt to create missing type (self-healing)
        const option = PROFILE_TYPE_OPTIONS.find(o => o.slug === selectedrole);
        if (option) {
          const { data: newType, error: insertError } = await supabase
            .from("profile_types")
            .insert({ slug: option.slug, label: option.label })
            .select()
            .single();
          if (!insertError && newType) profileTypeId = newType.id;
        }
      }

      if (!profileTypeId) throw new Error("Invalid role selected");

      const typeLabel = PROFILE_TYPE_OPTIONS.find(o => o.slug === selectedrole)?.label || selectedrole;

      // 3. Create initial profile
      const { error: profileError } = await supabase.from("user_profiles").insert({
        user_id: user.id,
        app_id: app.id,
        profile_type_id: profileTypeId,
        title: typeLabel,
        is_primary: true,
      });

      if (profileError) throw profileError;

      // 4. Initialize Wallet
      const rules = getBillingRules(selectedrole);
      const { data: wallet, error: walletError } = await supabase
        .from("wallets")
        .insert({
          user_id: user.id,
          balance: rules.initialCredits - 1,
          plan: "free",
        })
        .select()
        .single();

      if (!walletError && wallet) {
        // Log transactions
        await supabase.from("wallet_transactions").insert([
          {
            wallet_id: wallet.id,
            amount: rules.initialCredits,
            type: "bonus",
            description: `Welcome credits (${selectedrole})`,
          },
          {
            wallet_id: wallet.id,
            amount: -1,
            type: "consumption",
            description: `Initial profile creation: ${typeLabel}`,
          }
        ]);
      }

      toast({
        title: "Profile setup complete!",
        description: `Welcome to ${appName}, you're all set.`,
      });

      onComplete();
    } catch (error: any) {
      console.error("[ProfileOnboarding] Error:", error.message || error, error.details || "");
      toast({
        variant: "destructive",
        title: "Setup Failed",
        description: error.message || "Failed to initialize your profile",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center p-6 min-h-[400px]">
      <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-2xl border shadow-sm">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Complete Your Profile</h2>
          <p className="text-muted-foreground">
            Pick your role to get started with {appName}. We'll set up your workspace and add your welcome credits!
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>I am a...</Label>
            <Select value={selectedrole} onValueChange={setSelectedRole}>
              <SelectTrigger className="h-12 border-slate-200">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                {PROFILE_TYPE_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleComplete} 
            disabled={loading || !selectedrole} 
            className="w-full h-12 text-base font-semibold transition-all"
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
}
