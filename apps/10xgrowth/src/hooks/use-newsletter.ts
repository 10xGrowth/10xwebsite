'use client';

import { useMutation } from "@tanstack/react-query";
import { type NewsletterInput } from "@/lib/forms";
import { useToast } from "@platform/ui";

export function useNewsletter() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: NewsletterInput) => {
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
        title: "You're subscribed!",
        description: "Thanks for joining the 10xGrowth newsletter.",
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
