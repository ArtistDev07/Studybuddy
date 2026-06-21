"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getProductivityStats() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: (session!.user as { id: string }).id },
      select: {
        xp: true,
        currentStreak: true,
        longestStreak: true,
        totalStudyMinutes: true,
        habits: { include: { logs: true } }
      }
    });
    
    return { success: true, data: user };
  } catch (error) {
    return { success: false, error: "Failed to fetch stats" };
  }
}

export async function logStudySession(durationMinutes: number) {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const userId = (session!.user as { id: string }).id;
    
    await prisma.$transaction([
      prisma.pomodoroSession.create({
        data: {
          userId,
          duration: durationMinutes,
          completed: true,
        }
      }),
      prisma.user.update({
        where: { id: userId },
        data: {
          totalStudyMinutes: { increment: durationMinutes },
          xp: { increment: Math.floor(durationMinutes / 10) * 5 } // 5 XP per 10 mins
        }
      })
    ]);

    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to log session" };
  }
}
