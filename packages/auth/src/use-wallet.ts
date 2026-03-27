'use client';

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import { useAuth } from "./use-auth";
import type { Wallet, WalletTransaction } from "@platform/db";
import { getBillingRules } from "./constants";

export function useWallet() {
  const { user } = useAuth();
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWallet = useCallback(async () => {
    if (!user) {
      setWallet(null);
      setTransactions([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Get or create wallet
    let { data: walletData, error: walletError } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!walletData && !walletError) {
      // Create initial wallet
      const { data: newWallet, error: createError } = await supabase
        .from("wallets")
        .insert({
          user_id: user.id,
          balance: getBillingRules().initialCredits,
          plan: "free",
        })
        .select()
        .single();
      
      if (!createError) {
        walletData = newWallet;
        // Log initial bonus
        const rules = getBillingRules();
        await supabase.from("wallet_transactions").insert({
          wallet_id: newWallet.id,
          amount: rules.initialCredits,
          type: "bonus",
          description: "Welcome credits (Free plan)",
        });
      }
    }

    setWallet(walletData ? {
      ...walletData,
      userId: walletData.user_id,
      createdAt: walletData.created_at,
      updatedAt: walletData.updated_at
    } : null);

    if (walletData) {
      const { data: txData } = await supabase
        .from("wallet_transactions")
        .select("*")
        .eq("wallet_id", walletData.id)
        .order("created_at", { ascending: false });
      
      setTransactions((txData || []).map(tx => ({
        ...tx,
        walletId: tx.wallet_id,
        createdAt: tx.created_at
      })));
    }

    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchWallet();
  }, [fetchWallet]);

  const spendCredits = async (amount: number, description: string) => {
    if (!wallet || !user) return { error: new Error("Wallet not found") };
    if (wallet.balance < amount) return { error: new Error("Insufficient credits") };

    const newBalance = wallet.balance - amount;

    // Use a transaction-like approach (manual since Supabase JS doesn't support easy multi-table transactions without RPC)
    const { error: updateError } = await supabase
      .from("wallets")
      .update({ balance: newBalance, updated_at: new Date().toISOString() })
      .eq("id", wallet.id);

    if (updateError) return { error: updateError };

    const { error: txError } = await supabase
      .from("wallet_transactions")
      .insert({
        wallet_id: wallet.id,
        amount: -amount,
        type: "consumption",
        description,
      });

    if (!txError) {
      await fetchWallet();
    }

    return { error: txError };
  };

  return { wallet, transactions, loading, spendCredits, refetch: fetchWallet };
}
