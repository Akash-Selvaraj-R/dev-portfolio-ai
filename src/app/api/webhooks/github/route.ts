import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const payload = await req.json();
        const repoFullName = payload?.repository?.full_name;

        if (!repoFullName) {
            return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
        }

        // 6️⃣ WEBHOOK FILTERING
        // Process events ONLY when: repo.full_name matches user's SelectedRepo
        const isSelected = await prisma.selectedRepo.findFirst({
            where: { repoFullName },
        });

        if (!isSelected) {
            // Ignore others.
            console.log(`[Webhook] Ignoring event for unselected repo: ${repoFullName}`);
            return NextResponse.json({ message: "Repo not selected for tracking" });
        }

        // Process the selected repo event...
        console.log(`[Webhook] Processing event for: ${repoFullName}`);

        // Add logic here to update portfolio data if needed

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Webhook Error:", error);
        return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
    }
}
