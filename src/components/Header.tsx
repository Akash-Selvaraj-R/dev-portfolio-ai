"use client";

import Link from "next/link";
import { useSession, signOut, signIn } from "next-auth/react";
import { Code2, LogOut, User, Github } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";

export default function Header() {
    const { data: session, status } = useSession();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border glass">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                    <div className="bg-primary p-1.5 rounded-lg">
                        <Code2 className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-foreground">
                        DevPortfolio <span className="text-primary">AI</span>
                    </span>
                </Link>

                <nav className="flex items-center gap-4">
                    <ThemeSwitcher />
                    {status === "authenticated" ? (
                        <div className="flex items-center gap-4">
                            <Link
                                href="/dashboard"
                                className="text-sm font-medium text-secondary hover:text-foreground transition-colors"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/select-repos"
                                className="text-sm font-medium text-secondary hover:text-foreground transition-colors"
                            >
                                Repositories
                            </Link>

                            <div className="h-8 w-[1px] bg-border mx-1" />

                            <div className="flex items-center gap-3 pl-2">
                                <div className="flex flex-col items-end hidden sm:flex">
                                    <span className="text-xs font-semibold text-foreground">
                                        {session.user?.name}
                                    </span>
                                    <span className="text-[10px] text-secondary">
                                        @{session.user?.username}
                                    </span>
                                </div>
                                {session.user?.image ? (
                                    <img
                                        src={session.user.image}
                                        alt={session.user.name || "Avatar"}
                                        className="h-8 w-8 rounded-full border border-border shadow-sm"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-secondary/20 flex items-center justify-center border border-border">
                                        <User className="h-4 w-4 text-secondary" />
                                    </div>
                                )}
                                <button
                                    onClick={() => signOut({ callbackUrl: "/" })}
                                    className="rounded-full p-2 text-secondary hover:bg-secondary/10 hover:text-foreground transition-all"
                                    title="Sign out"
                                >
                                    <LogOut className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={() => signIn("github")}
                            className="flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition-all hover:opacity-90 active:scale-95"
                        >
                            <Github className="h-4 w-4" />
                            Sign in with GitHub
                        </button>
                    )}
                </nav>
            </div>
        </header>
    );
}
