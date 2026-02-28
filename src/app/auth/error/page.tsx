"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCcw } from "lucide-react";

export default function AuthErrorPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <div className="w-full max-w-md text-center space-y-8 glass p-12 rounded-[40px] border border-red-500/20 shadow-2xl">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500/10 text-red-500 mb-6 border border-red-500/20">
                    <AlertCircle className="h-10 w-10" />
                </div>

                <h1 className="text-3xl font-black tracking-tight text-foreground">
                    Authentication Error
                </h1>

                <p className="text-secondary leading-relaxed">
                    Something went wrong during the connection process. This could be due to invalid credentials,
                    expired sessions, or a temporary API issue.
                </p>

                <div className="flex flex-col gap-4">
                    <Link
                        href="/auth/signin"
                        className="flex items-center justify-center gap-2 rounded-2xl bg-foreground px-4 py-4 text-sm font-bold text-background transition-all hover:opacity-90"
                    >
                        <RefreshCcw className="h-4 w-4" />
                        Try Signing In Again
                    </Link>

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 rounded-2xl border border-border px-4 py-4 text-sm font-bold text-secondary transition-all hover:bg-secondary/10"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
