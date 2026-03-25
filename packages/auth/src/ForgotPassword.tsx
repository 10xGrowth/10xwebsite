'use client';

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "./supabase";
import AuthLayout from "./AuthLayout";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Label } from "@platform/ui/components/label";
import { useToast } from "@platform/ui";
import { useAppConfig } from "@platform/config";
import { Loader2, Mail, ArrowLeft } from "lucide-react";

const forgotPasswordSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword({ 
    containerClassName, 
    cardClassName 
}: { 
    containerClassName?: string; 
    cardClassName?: string; 
}) {
    const appConfig = useAppConfig();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordFormValues) => {
        setLoading(true);
        try {
            const origin = typeof window !== 'undefined' && window.location.hostname === 'localhost' 
                ? window.location.origin 
                : `https://${appConfig.domain}`;

            const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
                redirectTo: `${origin}/reset-password`,
            });

            if (error) throw error;

            setSubmitted(true);
            toast({
                title: "Reset link sent!",
                description: "Check your email for the password reset link.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Error",
                description: error.message || "Failed to send reset link",
            });
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <AuthLayout
                title="Check Your Email"
                subtitle="We've sent a password reset link to your email address."
                containerClassName={containerClassName}
                cardClassName={cardClassName}
            >
                <div className="space-y-6 text-center">
                    <div className="flex justify-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                            <Mail className="h-8 w-8 text-primary" />
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Click the link in the email to reset your password. If you didn't receive it, please check your spam folder.
                    </p>
                    <Link href="/login">
                        <Button variant="outline" className="w-full">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Login
                        </Button>
                    </Link>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout
            title="Forgot Password?"
            subtitle="Enter your email to receive a reset link"
            containerClassName={containerClassName}
            cardClassName={cardClassName}
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="email"
                            placeholder="name@example.com"
                            className="pl-10 border-input focus:border-primary"
                            {...register("email")}
                        />
                    </div>
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-11 shadow-md"
                >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Reset Link"}
                </Button>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Remember your password?{" "}
                    <Link href="/login">
                        <span className="text-primary hover:underline cursor-pointer font-semibold">Sign In</span>
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
