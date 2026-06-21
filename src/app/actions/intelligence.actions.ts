"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getStudentIntelligence() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const userId = (session!.user as { id: string }).id;

  try {
    let profile = await prisma.aIStudentProfile.findUnique({
      where: { userId }
    });

    if (!profile) {
      // Create initial profile if it doesn't exist
      profile = await prisma.aIStudentProfile.create({
        data: {
          userId,
          learningSpeed: 55.0,
          retentionScore: 60.0,
          focusScore: 75.0,
          consistencyScore: 40.0,
          productivityScore: 65.0,
          placementReadiness: 25.0,
          resumeReadiness: 10.0,
          interviewReadiness: 15.0,
          codingReadiness: 30.0,
          industryReadiness: 20.0,
          strongTopics: ["Arrays", "SQL Basics", "HTML/CSS"],
          weakTopics: ["Dynamic Programming", "Normalization", "React Hooks"],
          interests: ["Web Development", "AI/ML"]
        }
      });
    }

    return { success: true, data: profile };
  } catch (error) {
    console.error("Failed to fetch intelligence profile:", error);
    return { success: false, error: "Failed to fetch profile" };
  }
}

export async function getTimeAnalytics() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const userId = (session!.user as { id: string }).id;

  try {
    const analytics = await prisma.aITimeAnalytics.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
      take: 30 // Last 30 days
    });

    // Mock data if empty
    if (analytics.length === 0) {
      const mockData = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return {
          id: `mock-${i}`,
          userId,
          date,
          totalMinutes: Math.floor(Math.random() * 120) + 60,
          focusMinutes: Math.floor(Math.random() * 90) + 30,
          subjectId: null
        };
      });
      return { success: true, data: mockData };
    }

    return { success: true, data: analytics };
  } catch (error) {
    return { success: false, error: "Failed to fetch time analytics" };
  }
}
