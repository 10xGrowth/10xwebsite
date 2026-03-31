'use client';

import { useWallet } from "./use-wallet";
import { motion } from "framer-motion";
import { Wallet, CreditCard, History, Zap, CheckCircle2, ArrowUpRight, ArrowDownRight, Sparkles } from "lucide-react";
import { Button } from "@platform/ui/components/button";
import { cn } from "@platform/ui";
import { formatDistanceToNow } from "date-fns";
import { SUBSCRIPTION_PLANS } from "@platform/config";



export function WalletView({ onViewPlans }: { onViewPlans?: () => void }) {

  const { wallet, transactions, loading } = useWallet();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-primary/95 to-primary/80 text-primary-foreground rounded-[2rem] p-8 shadow-xl shadow-primary/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl -mr-32 -mt-32 rounded-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 blur-2xl -ml-16 -mb-16 rounded-full" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 opacity-80 mb-2">
              <Wallet size={18} />
              <span className="text-sm font-medium uppercase tracking-wider">Available Credits</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-bold tracking-tight">{wallet?.balance ?? 0}</span>
              <span className="text-lg opacity-80">tokens</span>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium">
              <Zap size={14} className="text-amber-300 fill-amber-300" />
              {Object.values(SUBSCRIPTION_PLANS).find(p => p.id === wallet?.plan)?.name || 'Free Plan'}
            </div>

          </div>
          
          <div className="flex flex-col gap-3">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-xl px-8 font-semibold">
              Get More Credits
            </Button>
            <p className="text-xs text-center opacity-70">Credits never expire</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Plan Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap size={20} className="text-primary" /> Your Plan
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-muted/50 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">Current Status</p>
                <p className="font-bold text-lg capitalize">{wallet?.plan ?? 'Free'}</p>
              </div>
              <div className="space-y-3">
                {Object.values(SUBSCRIPTION_PLANS).find(p => p.id === wallet?.plan)?.features.slice(0, 3).map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
                {(wallet?.plan === 'free' || !wallet?.plan) && (
                  <div className="flex items-center gap-3 text-sm opacity-50">
                    <Sparkles size={16} className="text-primary/50 shrink-0" />
                    <span>AI Content & Analytics</span>
                  </div>
                )}
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-2 rounded-xl border-primary/20 hover:bg-primary/5 hover:text-primary transition-all"
                onClick={() => {
                  if (onViewPlans) {
                    onViewPlans();
                  } else {
                    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                View All Plans
              </Button>


            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm min-h-[400px]">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <History size={20} className="text-primary" /> Transaction History
            </h3>
            
            {transactions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <div className="p-4 rounded-2xl bg-muted mb-4 opacity-50">
                  <CreditCard size={32} />
                </div>
                <p>No transactions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {transactions.map((tx, i) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-2xl border border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2.5 rounded-xl",
                        tx.amount > 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                      )}>
                        {tx.amount > 0 ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-foreground">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(tx.createdAt!), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                    <div className={cn(
                      "font-bold",
                      tx.amount > 0 ? "text-emerald-500" : "text-foreground"
                    )}>
                      {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
