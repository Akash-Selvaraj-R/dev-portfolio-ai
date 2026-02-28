import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { GitHubService } from "@/services/github";

export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session || !session.accessToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const githubService = new GitHubService(session.accessToken as string);
        const repos = await githubService.getUserRepos();

        return NextResponse.json(repos);
    } catch (error: any) {
        console.error("Error fetching GitHub repos:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch repositories" }, { status: 500 });
    }
}
