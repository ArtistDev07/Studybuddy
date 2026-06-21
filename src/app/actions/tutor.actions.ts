"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getTutorSessions() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const userId = (session!.user as { id: string }).id;

  try {
    const sessions = await prisma.aITutorSession.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' }
    });

    return { success: true, data: sessions };
  } catch (error) {
    return { success: false, error: "Failed to fetch tutor sessions" };
  }
}

export async function sendMessageToTutor(sessionId: string, message: string) {
  // In a real app, this calls an LLM and saves both the user message and the LLM response to DB.
  return {
    success: true,
    data: {
      role: "assistant",
      content: "This is a simulated AI response. In production, I would use your Student Profile context to provide a perfectly tailored explanation."
    }
  };
}
