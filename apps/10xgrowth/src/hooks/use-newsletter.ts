'use client';

import { useMutation } from "@tanstack/react-query";
import { type InsertSubscriber } from "@platform/db";
import { useToast } from "@platform/ui";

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
        let errorMessage = "Failed to subscribe";
        try {
          const err = await response.json();
          errorMessage = err.message || errorMessage;
        } catch (e) {
          // If response is not JSON, use the status text if available
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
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
