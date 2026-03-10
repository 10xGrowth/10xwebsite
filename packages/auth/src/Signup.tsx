'use client';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@platform/ui/components/select";
import { useToast } from "@platform/ui";
import { useAppConfig } from "@platform/config";
import { Loader2, Mail, Lock, User, CheckCircle2 } from "lucide-react";

const signupSchema = z.object({
    fullName: z.string().min(2, "Full name is required"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    profileType: z.string().min(1, "Please select a profile type"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const profileTypeOptions = [
    { value: "entrepreneur", label: "Entrepreneur" },
    { value: "investor", label: "Investor" },
    { value: "student", label: "Student" },
    { value: "professional", label: "Professional" },
];

export default function Signup() {
    const router = useRouter();
    const { toast } = useToast();
    const { slug: appSlug, name: appName } = useAppConfig();
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<SignupFormValues>({
        resolver: zodResolver(signupSchema),
    });

    const selectedType = watch("profileType");

    const onSubmit = async (data: SignupFormValues) => {
        setLoading(true);
        try {
            const { data: authData, error } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
                options: {
                    data: {
                        full_name: data.fullName,
                    }
                }
            });

            if (error) throw error;

            // Create global profile and app membership
            if (authData.user) {
                const userId = authData.user.id;

                // Create global profile
                await supabase.from("global_profiles").upsert({
                    id: userId,
                    full_name: data.fullName,
                    email: data.email,
                });

                // Get app ID from slug
                const { data: app } = await supabase
                    .from("apps")
                    .select("id")
                    .eq("slug", appSlug)
                    .single();

                if (app) {
                    // Create app membership
                    await supabase.from("user_app_memberships").insert({
                        user_id: userId,
                        app_id: app.id,
                    });

                    // Get profile type ID and create initial profile
                    const { data: profileType } = await supabase
                        .from("profile_types")
                        .select("id")
                        .eq("slug", data.profileType)
                        .single();

                    if (profileType) {
                        const typeLabel = profileTypeOptions.find(o => o.value === data.profileType)?.label || data.profileType;
                        await supabase.from("user_profiles").insert({
                            user_id: userId,
                            app_id: app.id,
                            profile_type_id: profileType.id,
                            title: typeLabel,
                            is_primary: true,
                        });
                    }
                }
            }

            setIsSuccess(true);
            toast({
                title: "Registration successful!",
                description: "Please check your email to verify your account.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Error",
                description: error.message || "Failed to create account",
            });
        } finally {
            setLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <AuthLayout title="Check your inbox" subtitle="Verification link sent">
                <div className="text-center py-6">
                    <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                    </div>
                    <p className="text-slate-600 mb-8">
                        Success! We've sent a verification link to your email. Please click the link to activate your account.
                    </p>
                    <Button onClick={() => router.push("/login")} className="w-full bg-[hsl(var(--blue-tech))] text-white">
                        Return to Login
                    </Button>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout
            title="Create Account"
            subtitle={`Start your growth journey with ${appName}`}
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                            id="fullName"
                            placeholder="John Doe"
                            className="pl-10 border-slate-200 focus:border-[hsl(var(--blue-tech))]"
                            {...register("fullName")}
                        />
                    </div>
                    {errors.fullName && <p className="text-xs text-red-500">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                            id="email"
                            placeholder="name@example.com"
                            className="pl-10 border-slate-200 focus:border-[hsl(var(--blue-tech))]"
                            {...register("email")}
                        />
                    </div>
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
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

                <div className="space-y-2">
                    <Label>I am a...</Label>
                    <Select value={selectedType} onValueChange={(val) => setValue("profileType", val, { shouldValidate: true })}>
                        <SelectTrigger className="border-slate-200 focus:border-[hsl(var(--blue-tech))]">
                            <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                            {profileTypeOptions.map(opt => (
                                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.profileType && <p className="text-xs text-red-500">{errors.profileType.message}</p>}
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))]/90 text-white h-11 mt-2 shadow-md"
                >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
                </Button>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?{" "}
                    <Link href="/login">
                        <span className="text-[hsl(var(--blue-tech))] hover:underline cursor-pointer font-semibold">Sign in</span>
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
