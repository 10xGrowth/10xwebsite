import { useState } from "react";
import { useLocation } from "wouter";
import { SEO } from "@/components/SEO";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/lib/supabase";
import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, Lock, User, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "wouter";

const signupSchema = z.object({
    fullName: z.string().min(2, "Full name is required"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function Signup() {
    const [, setLocation] = useLocation();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
        resolver: zodResolver(signupSchema),
    });

    const onSubmit = async (data: SignupFormValues) => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
                options: {
                    data: {
                        full_name: data.fullName,
                    }
                }
            });

            if (error) throw error;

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

    const handleSSORedirect = () => {
        window.location.href = "https://sas-saarjan.vercel.app/signup?redirect=10xgrowth.com";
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
                    <Button onClick={() => setLocation("/login")} className="w-full bg-[hsl(var(--blue-tech))] text-white">
                        Return to Login
                    </Button>
                </div>
            </AuthLayout>
        );
    }

    return (
        <>
        <SEO
            title="Sign Up | 10xGrowth"
            description="Create your 10xGrowth account."
            noIndex
        />
        <AuthLayout
            title="Create Account"
            subtitle="Start your growth journey with 10xGrowth"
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

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))]/90 text-white h-11 mt-2 shadow-md"
                >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
                </Button>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-100" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-slate-400 font-medium">Or</span>
                    </div>
                </div>

                <Button
                    variant="outline"
                    type="button"
                    className="w-full border-slate-200 hover:bg-slate-50 text-slate-700 h-11"
                    onClick={handleSSORedirect}
                >
                    <ExternalLink className="mr-2 h-4 w-4 text-[hsl(var(--blue-tech))]" />
                    Join with SaSarjan
                </Button>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?{" "}
                    <Link href="/login">
                        <span className="text-[hsl(var(--blue-tech))] hover:underline cursor-pointer font-semibold">Sign in</span>
                    </Link>
                </p>
            </form>
        </AuthLayout>
        </>
    );
}
