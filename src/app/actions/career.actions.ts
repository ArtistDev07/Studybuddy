"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getCareerRoadmaps() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const userId = (session!.user as { id: string }).id;

  try {
    const roadmaps = await prisma.aICareerRoadmap.findMany({
      where: { userId },
      include: { milestones: { orderBy: { order: 'asc' } } }
    });

    if (roadmaps.length === 0) {
      // Mock roadmaps
      const mockRoadmap = {
        id: "rm1",
        userId,
        targetRole: "Full Stack Engineer",
        status: "ACTIVE",
        progress: 35.0,
        createdAt: new Date(),
        updatedAt: new Date(),
        milestones: [
          { id: "m1", roadmapId: "rm1", title: "Master HTML/CSS & Basics", description: "Learn responsive design.", isCompleted: true, order: 1, type: "SKILL" },
          { id: "m2", roadmapId: "rm1", title: "JavaScript Fundamentals", description: "ES6+, Async, DOM.", isCompleted: true, order: 2, type: "SKILL" },
          { id: "m3", roadmapId: "rm1", title: "React & Next.js Core", description: "Components, Server Actions, App Router.", isCompleted: false, order: 3, type: "SKILL" },
          { id: "m4", roadmapId: "rm1", title: "Build an E-commerce Clone", description: "Full stack project with Stripe.", isCompleted: false, order: 4, type: "PROJECT" },
          { id: "m5", roadmapId: "rm1", title: "Database Architecture", description: "PostgreSQL & Prisma.", isCompleted: false, order: 5, type: "SKILL" },
        ]
      };
      return { success: true, data: [mockRoadmap] };
    }

    return { success: true, data: roadmaps };
  } catch (error) {
    console.error("Failed to fetch career roadmaps:", error);
    return { success: false, error: "Failed to fetch roadmaps" };
  }
}

export async function getResumeData() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return null;
  }
  const userId = (session!.user as { id: string }).id;

  try {
    const resumes = await prisma.resume.findMany({
      where: { userId },
      orderBy: { isDefault: 'desc' },
      take: 1
    });

    if (resumes.length > 0) {
      return resumes[0];
    }

    // Default template if none exists
    return {
      id: "new",
      title: "New Resume",
      atsScore: 0,
      isDefault: true,
      content: JSON.stringify({
        personalInfo: { name: session?.user?.name || "", email: session?.user?.email || "", phone: "", linkedin: "", github: "" },
        experience: [],
        education: [],
        skills: []
      })
    };
  } catch (error) {
    console.error("Failed to fetch resume:", error);
    return null;
  }
}

export async function saveResume(data: any) {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }
  const userId = (session!.user as { id: string }).id;

  try {
    if (data.id && data.id !== "new") {
      await prisma.resume.update({
        where: { id: data.id },
        data: {
          title: data.title,
          content: typeof data.content === 'string' ? data.content : JSON.stringify(data.content),
          atsScore: data.atsScore,
          isDefault: data.isDefault
        }
      });
    } else {
      await prisma.resume.create({
        data: {
          userId,
          title: data.title || "My Resume",
          content: typeof data.content === 'string' ? data.content : JSON.stringify(data.content),
          atsScore: data.atsScore || 0,
          isDefault: true
        }
      });
    }
    return { success: true };
  } catch (error) {
    console.error("Failed to save resume:", error);
    return { success: false, error: "Failed to save resume" };
  }
}

export async function getPortfolioData() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return null;
  }
  const userId = (session!.user as { id: string }).id;

  try {
    const portfolio = await prisma.portfolio.findUnique({
      where: { userId }
    });

    if (portfolio) return portfolio;

    return {
      customUrl: "",
      theme: "light",
      bio: "",
      isPublic: true
    };
  } catch (error) {
    console.error("Failed to fetch portfolio:", error);
    return null;
  }
}

export async function updatePortfolio(data: any) {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }
  const userId = (session!.user as { id: string }).id;

  try {
    await prisma.portfolio.upsert({
      where: { userId },
      update: {
        customUrl: data.customUrl,
        theme: data.theme,
        bio: data.bio,
        isPublic: data.isPublic
      },
      create: {
        userId,
        customUrl: data.customUrl,
        theme: data.theme || "light",
        bio: data.bio,
        isPublic: data.isPublic ?? true
      }
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to update portfolio:", error);
    return { success: false, error: "Failed to update portfolio" };
  }
}
