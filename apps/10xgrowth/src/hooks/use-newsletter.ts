'use client';

import { useMutation } from "@tanstack/react-query";
import { type InsertSubscriber } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useNewsletter() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertSubscriber) => {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Failed to subscribe");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Welcome to the ecosystem!",
        description: "You've successfully joined our growth newsletter.",
        variant: "default",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
