"use client";

import { signIn } from "next-auth/react";
import { Github, Code2, ShieldCheck, Sparkles } from "lucide-react";

export default function SignInPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent)] pointer-events-none" />

            <div className="w-full max-w-md space-y-8 glass p-10 rounded-[40px] border border-border relative z-10 shadow-2xl">
                <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary shadow-xl shadow-primary/20 mb-6">
                        <Code2 className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight text-foreground">
                        Welcome Back
                    </h2>
                    <p className="mt-3 text-secondary">
                        Sign in to manage your AI-powered portfolio
                    </p>
                </div>

                <div className="mt-10 space-y-6">
                    <button
                        onClick={() => signIn("github", { callbackUrl: "/select-repos" })}
                        className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground px-4 py-4 text-sm font-bold text-background transition-all hover:opacity-90 active:scale-[0.98]"
                    >
                        <Github className="h-5 w-5" />
                        Continue with GitHub
                    </button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-4 text-secondary font-bold tracking-widest">Secure Entry</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-secondary/5 border border-border">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <span className="text-[10px] font-bold uppercase text-secondary">Protected</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-secondary/5 border border-border">
                            <Sparkles className="h-5 w-5 text-accent" />
                            <span className="text-[10px] font-bold uppercase text-secondary">AI Enabled</span>
                        </div>
                    </div>
                </div>

                <p className="text-center text-xs text-secondary mt-8">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                    We only access your public repository data.
                </p>
            </div>
        </div>
    );
}
