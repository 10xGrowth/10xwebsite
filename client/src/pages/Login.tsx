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
import { Loader2, Mail, Lock, ExternalLink } from "lucide-react";
import { Link } from "wouter";

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
    const [, setLocation] = useLocation();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password,
            });

            if (error) throw error;

            toast({
                title: "Welcome back!",
                description: "Successfully logged in.",
            });

            setLocation("/");
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Error",
                description: error.message || "Failed to log in",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSSORedirect = () => {
        window.location.href = "https://sas-saarjan.vercel.app/login?redirect=10xgrowth.com";
    };

    return (
        <>
        <SEO
            title="Login | 10xGrowth"
            description="Sign in to your 10xGrowth account."
            noIndex
        />
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your dashboard"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                    </div>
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
                    className="w-full bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))]/90 text-white h-11 shadow-md"
                >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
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
                    Sign in with SaSarjan
                </Button>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{" "}
                    <Link href="/signup">
                        <span className="text-[hsl(var(--blue-tech))] hover:underline cursor-pointer font-semibold">Join us</span>
                    </Link>
                </p>
            </form>
        </AuthLayout>
        </>
    );
}
