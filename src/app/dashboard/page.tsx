import PortfolioView from "@/components/PortfolioView";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/");
    }

    const { user: sessionUser } = session;

    // Check if user has selected repos
    const user = await prisma.user.findFirst({
        where: {
            OR: [
                { email: sessionUser.email || undefined },
                { githubId: sessionUser.githubId || undefined }
            ]
        },
        include: {
            selectedRepos: true
        }
    });

    if (!user || user.selectedRepos.length === 0) {
        redirect("/select-repos");
    }

    return (
        <main className="min-h-screen bg-background pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-8">
                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
                            Portfolio <span className="text-primary">Dashboard</span>
                        </h1>
                        <p className="mt-2 text-lg text-secondary">
                            Customize and preview your AI-generated portfolio.
                        </p>
                    </div>
                    <div className="flex items-center gap-4 bg-card border border-border p-3 rounded-2xl shadow-sm">
                        <img
                            src={session.user.image || ""}
                            alt={session.user.name || ""}
                            className="w-12 h-12 rounded-full border border-border shadow-sm"
                        />
                        <div>
                            <p className="text-sm font-bold text-foreground">{session.user.name}</p>
                            <Link
                                href="/select-repos"
                                className="text-xs text-primary font-semibold hover:underline"
                            >
                                Change Repositories
                            </Link>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:border-primary/50 transition-colors flex flex-col items-center justify-center">
                        <p className="text-secondary text-sm font-semibold tracking-wide uppercase">Tracked Repos</p>
                        <p className="text-4xl font-black text-foreground mt-2">{user.selectedRepos.length}</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:border-primary/50 transition-colors flex flex-col items-center justify-center">
                        <p className="text-secondary text-sm font-semibold tracking-wide uppercase">Resumes</p>
                        <p className="text-4xl font-black text-foreground mt-2">0</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:border-primary/50 transition-colors flex flex-col items-center justify-center">
                        <p className="text-secondary text-sm font-semibold tracking-wide uppercase">Profile Views</p>
                        <p className="text-4xl font-black text-primary mt-2">1.2k</p>
                    </div>
                    <div className="p-0 border border-primary bg-primary/5 rounded-2xl shadow-sm hover:bg-primary/10 transition-colors flex flex-col items-center justify-center overflow-hidden">
                        <Link
                            href="/resume-builder"
                            className="w-full h-full p-6 flex flex-col items-center justify-center gap-2 group text-primary"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text w-8 h-8 group-hover:scale-110 transition-transform">
                                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                                <path d="M10 9H8" />
                                <path d="M16 13H8" />
                                <path d="M16 17H8" />
                            </svg>
                            <span className="font-bold">Build Resume</span>
                        </Link>
                    </div>
                </div>

                <PortfolioView />
            </div>
        </main>
    );
}
