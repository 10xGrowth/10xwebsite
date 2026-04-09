'use client';

import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Loader2, Mail, Lock } from "lucide-react";
import { SocialAuth } from "./SocialAuth";

function getAuthErrorMessage(error: unknown): string {
    if (!error) return "Failed to log in. Please try again.";
    if (typeof error === "string") return error;
    const msg = (error as any)?.message;
    if (typeof msg === "string" && msg.length > 0) {
        if (msg.includes("Invalid login credentials")) return "Incorrect email or password.";
        if (msg.includes("Email not confirmed")) return "Please verify your email address before logging in.";
        if (msg.includes("User not found")) return "No account found with this email.";
        if (msg.includes("Too many requests")) return "Too many attempts. Please wait a moment and try again.";
        if (msg.includes("Network")) return "Network error. Check your connection and try again.";
        return msg;
    }
    return "Failed to log in. Please try again.";
}

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login({ 
    containerClassName, 
    cardClassName 
}: { 
    containerClassName?: string; 
    cardClassName?: string; 
}) {
    const router = useRouter();
    const { toast } = useToast();
    const { slug: appSlug } = useAppConfig();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        setLoading(true);
        try {
            const { data: authData, error } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password,
            });

            if (error) {
                console.error("[Login] signInWithPassword error:", error);
                const msg = getAuthErrorMessage(error);
                toast({ variant: "destructive", title: "Login failed", description: msg });
                return;
            }

            // Ensure global profile and app membership exist (for users who signed up before this system or via other apps)
            if (authData.user) {
                const userId = authData.user.id;

                const { data: existingProfile, error: profileFetchError } = await supabase
                    .from("global_profiles")
                    .select("id")
                    .eq("id", userId)
                    .single();

                if (profileFetchError && profileFetchError.code !== "PGRST116") {
                    console.error("[Login] global_profiles fetch error:", profileFetchError);
                }

                if (!existingProfile) {
                    const { error: upsertError } = await supabase.from("global_profiles").upsert({
                        id: userId,
                        full_name: authData.user.user_metadata?.full_name || data.email.split("@")[0],
                        email: data.email,
                    });
                    if (upsertError) console.error("[Login] global_profiles upsert error:", upsertError);
                }

                const { data: app, error: appError } = await supabase
                    .from("apps")
                    .select("id")
                    .eq("slug", appSlug)
                    .single();

                if (appError && appError.code !== "PGRST116") {
                    console.error("[Login] apps fetch error:", appError);
                }

                if (app) {
                    const { data: existingMembership, error: membershipError } = await supabase
                        .from("user_app_memberships")
                        .select("id")
                        .eq("user_id", userId)
                        .eq("app_id", app.id)
                        .single();

                    if (membershipError && membershipError.code !== "PGRST116") {
                        console.error("[Login] membership fetch error:", membershipError);
                    }

                    if (!existingMembership) {
                        const { error: insertError } = await supabase.from("user_app_memberships").insert({
                            user_id: userId,
                            app_id: app.id,
                        });
                        if (insertError) console.error("[Login] membership insert error:", insertError);
                    }
                }
            }

            toast({
                title: "Welcome back!",
                description: "Successfully logged in.",
            });

            router.push("/dashboard");
        } catch (error: unknown) {
            console.error("[Login] unexpected error:", error);
            toast({
                variant: "destructive",
                title: "Login failed",
                description: getAuthErrorMessage(error),
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your dashboard"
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

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <Link href="/forgot-password">
                            <span className="text-xs text-primary hover:underline font-medium">Forgot password?</span>
                        </Link>
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="pl-10 border-slate-200 focus:border-[hsl(var(--blue-tech))]"
                            {...register("password")}
                        />
                    </div>
                    {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-11 shadow-md"
                >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                </Button>

                <SocialAuth />

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Don't have an account?{" "}
                    <Link href="/signup">
                        <span className="text-primary hover:underline cursor-pointer font-semibold">Join us</span>
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
