import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { selectedRepos } = await req.json();

        // Find user by email or githubId
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: session.user.email || undefined },
                    { githubId: session.user.githubId || undefined }
                ]
            }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Save selections to database
        // Delete existing selections first to allow updating
        await prisma.selectedRepo.deleteMany({
            where: { userId: user.id }
        });

        const creations = selectedRepos.map((repo: any) => ({
            repoId: repo.repoId,
            repoFullName: repo.repoFullName,
            userId: user.id,
        }));

        await prisma.selectedRepo.createMany({
            data: creations,
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Error saving selected repos:", error);
        return NextResponse.json({ error: "Failed to save repositories" }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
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

        return NextResponse.json(user?.selectedRepos || []);
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to fetch saved repositories" }, { status: 500 });
    }
}
