'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useAppConfig } from "@platform/config";
import { cn } from "@platform/ui";
import { Heart } from "lucide-react";

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subtitle: string;
    containerClassName?: string;
    cardClassName?: string;
}

export default function AuthLayout({ 
    children, 
    title, 
    subtitle,
    containerClassName,
    cardClassName 
}: AuthLayoutProps) {
    const { logo, name } = useAppConfig();

    return (
        <div className={cn(
            "min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-50/50 dark:bg-transparent",
            containerClassName
        )}>
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[hsl(var(--blue-tech))]/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[hsl(var(--orange-action))]/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md z-10"
            >
                <div className="text-center mb-8">
                    <Link href="/">
                        {logo ? (
                            <Image 
                                src={logo} 
                                alt={name} 
                                width={200}
                                height={48} 
                                className="h-12 w-auto mx-auto mb-6 cursor-pointer hover:opacity-80 transition-opacity" 
                            />
                        ) : (
                            <div className="flex items-center justify-center gap-2 mb-6 group cursor-pointer hover:opacity-80 transition-opacity">
                                <Heart className="w-8 h-8 text-primary" fill="currentColor" />
                                <span className="text-2xl font-bold tracking-tight text-foreground">{name}</span>
                            </div>
                        )}
                    </Link>
                    <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
                    <p className="text-muted-foreground">{subtitle}</p>
                </div>

                <div className={cn(
                    "bg-background p-8 rounded-2xl shadow-xl border border-border relative overflow-hidden",
                    cardClassName
                )}>
                    {/* Accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(var(--blue-tech))] to-[hsl(var(--orange-action))]" />

                    {children}
                </div>

                <p className="mt-8 text-center text-sm text-muted-foreground/60">
                    &copy; {new Date().getFullYear()} {name}. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
}
