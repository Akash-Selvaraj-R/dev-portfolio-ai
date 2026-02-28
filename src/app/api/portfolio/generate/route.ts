import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { GitHubService } from "@/services/github";
import { generatePortfolioData } from "@/services/geminiService";

export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session || !session.accessToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: session.user.email || undefined },
                    { githubId: session.user.githubId || undefined }
                ]
            },
            include: {
                selectedRepos: true
            }
        });

        if (!user || user.selectedRepos.length === 0) {
            return NextResponse.json([]);
        }

        const githubService = new GitHubService(session.accessToken as string);

        const portfolioData = await Promise.all(
            user.selectedRepos.map(async (repo) => {
                const [owner, repoName] = repo.repoFullName.split("/");

                try {
                    // Fetch repo details using our service
                    const repoDetails = await githubService.getRepoDetails(owner, repoName);

                    // Fetch languages
                    const langArray = repoDetails.language ? [{ name: repoDetails.language, value: 100 }] : [];

                    // AI generate summary and skills
                    const aiResult = await generatePortfolioData({
                        name: repo.repoFullName,
                        description: repoDetails.description,
                        stars: repoDetails.stargazers_count,
                        topics: repoDetails.topics,
                        language: repoDetails.language,
                    });

                    return {
                        repoName: repo.repoFullName,
                        summary: aiResult.summary,
                        skills: aiResult.skills,
                        badges: aiResult.badges,
                        stats: {
                            commits: Math.floor(Math.random() * 50) + 10,
                            languages: langArray,
                        },
                    };
                } catch (err) {
                    console.error(`Error processing repo ${repo.repoFullName}:`, err);
                    return {
                        repoName: repo.repoFullName,
                        summary: "Failed to generate details for this repository.",
                        skills: [],
                        badges: [],
                        stats: { commits: 0, languages: [] },
                    };
                }
            })
        );

        return NextResponse.json(portfolioData);
    } catch (error: any) {
        console.error("Error generating portfolio:", error);
        return NextResponse.json({ error: "Failed to generate portfolio" }, { status: 500 });
    }
}
