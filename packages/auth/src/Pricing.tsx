'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Star, Rocket, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { cn } from '@platform/ui';
import { SUBSCRIPTION_PLANS } from '@platform/config';

import { useAuth, useWallet } from '@platform/auth';
import { useToast } from '@platform/ui';
import { Loader2 } from 'lucide-react';


export function Pricing() {
  const { user } = useAuth();
  const { wallet, refetch } = useWallet();
  const { toast } = useToast();
  const [upgradingFor, setUpgradingFor] = React.useState<string | null>(null);

  const handleUpgrade = async (plan: any) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to upgrade your plan.",
        variant: "destructive",
      });
      return;
    }

    setUpgradingFor(plan.id);
    try {
      const res = await fetch('/api/billing/upgrade', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          planId: plan.id,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast({
          title: "Plan Upgraded!",
          description: data.message,
        });
        await refetch();
      } else {
        throw new Error(data.error || "Upgrade failed");
      }
    } catch (error) {
      toast({
        title: "Upgrade Failed",
        description: error instanceof Error ? error.message : "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setUpgradingFor(null);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
          >
            Choose Your Growth Path
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Unlock powerful tools, AI-driven insights, and priority visibility to accelerate your professional journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.values(SUBSCRIPTION_PLANS).map((plan, index) => (
            <PricingCard 
              key={plan.id} 
              plan={plan} 
              index={index} 
              onUpgrade={() => handleUpgrade(plan)}
              isCurrentPlan={wallet?.plan === (Object.keys(SUBSCRIPTION_PLANS).find(key => (SUBSCRIPTION_PLANS as any)[key].id === plan.id) || 'free')}
              isLoading={upgradingFor === plan.id}
            />
          ))}
        </div>


        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 rounded-[2.5rem] bg-accent/30 border border-border/50 backdrop-blur-sm text-center"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-background bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                +2k
              </div>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              Joined by <span className="text-foreground font-bold underline decoration-primary/30">2,000+ professionals</span> accelerating their growth this month.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCard({ plan, index, onUpgrade, isCurrentPlan, isLoading }: { plan: any; index: number; onUpgrade: () => void; isCurrentPlan: boolean; isLoading: boolean }) {
  const isTier1 = plan.id === 'pro';
  const isTier2 = plan.id === 'enterprise';
  const isFree = plan.id === 'free';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className={cn(
        "relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-300",
        isTier1 ? "bg-primary text-primary-foreground border-primary shadow-2xl shadow-primary/20 scale-105 z-10" : "bg-card border-border hover:border-primary/30 shadow-xl shadow-black/5"
      )}
    >
      {isTier1 && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
          Most Popular
        </div>
      )}

      <div className="mb-8">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center mb-6",
          isTier1 ? "bg-white/20" : "bg-primary/10 text-primary"
        )}>
          {isFree ? <Zap size={24} /> : isTier1 ? <Star size={24} className="fill-current" /> : <Rocket size={24} />}
        </div>
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black">₹{plan.price}</span>
          <span className={cn("text-sm opacity-70 font-medium", !isTier1 && "text-muted-foreground")}>/{plan.interval}</span>
        </div>
        <p className={cn("mt-4 text-sm font-medium", isTier1 ? "text-white/80" : "text-muted-foreground")}>
          {isFree ? "Perfect for exploring the platform features." : isTier1 ? "Ideal for active professionals seeking growth." : "For high-impact users and organizations."}
        </p>
      </div>

      <div className="flex-1 space-y-4 mb-8">
        <div className={cn("text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2")}>What's included:</div>
        {plan.features.map((feature: string) => (
          <div key={feature} className="flex items-start gap-3">
            <div className={cn(
              "mt-1 p-0.5 rounded-full",
              isTier1 ? "bg-white/20" : "bg-primary/10 text-primary"
            )}>
              <Check size={14} strokeWidth={3} />
            </div>
            <span className="text-sm font-medium leading-tight">{feature}</span>
          </div>
        ))}
        {isTier2 && (
          <div className="flex items-start gap-3">
            <div className="mt-1 p-0.5 rounded-full bg-white/20">
              <Shield size={14} strokeWidth={2} />
            </div>
            <span className="text-sm font-medium">Identity Verification Badge</span>
          </div>
        )}
      </div>

      <Button 
        disabled={isCurrentPlan || isLoading}
        onClick={onUpgrade}
        className={cn(
          "w-full py-7 rounded-2xl font-bold text-base transition-all group",
          isTier1 
            ? "bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/10" 
            : isTier2
              ? "bg-gradient-to-r from-primary to-purple-600 text-white border-none hover:opacity-90"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          isCurrentPlan && "opacity-50 cursor-default"
        )}
      >
        {isLoading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : isCurrentPlan ? (
          "Current Plan"
        ) : (
          <>
            {"Get Started"}
            <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </Button>

      
      {plan.credits > 0 && (
        <p className={cn(
          "text-center mt-4 text-[11px] font-bold uppercase tracking-tighter opacity-60",
        )}>
          Includes {plan.credits} Credits / month
        </p>
      )}
    </motion.div>
  );
}
