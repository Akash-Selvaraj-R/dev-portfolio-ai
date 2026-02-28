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
        const { theme } = await req.json();

        if (!theme) {
            return NextResponse.json({ error: "Theme is required" }, { status: 400 });
        }

        const user = await prisma.user.updateMany({
            where: {
                OR: [
                    { email: session.user.email || undefined },
                    { githubId: session.user.githubId || undefined }
                ]
            },
            data: {
                preferredTheme: theme
            }
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Error saving theme:", error);
        return NextResponse.json({ error: "Failed to save theme" }, { status: 500 });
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
            select: {
                preferredTheme: true
            }
        });

        return NextResponse.json({ theme: user?.preferredTheme || "modern" });
    } catch (error: any) {
        console.error("Error fetching theme:", error);
        return NextResponse.json({ theme: "modern" });
    }
}
