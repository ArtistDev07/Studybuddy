"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getRecommendations() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const userId = (session!.user as { id: string }).id;

  try {
    const recommendations = await prisma.aIRecommendation.findMany({
      where: { userId, isDismissed: false },
      orderBy: { matchScore: 'desc' },
      take: 10
    });

    return { success: true, data: recommendations };
  } catch (error) {
    console.error("Failed to fetch recommendations:", error);
    return { success: false, error: "Failed to fetch recommendations" };
  }
}
