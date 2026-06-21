"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function updateOnboardingProfile(data: {
  university: string;
  college: string;
  branch: string;
  semester: string;
  careerGoal: string;
  learningStyle: string;
}) {
  const session = await getServerSession(authOptions);
  
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    // 1. Ensure University exists or create
    let university = await prisma.university.findUnique({
      where: { name: data.university },
    });
    
    if (!university) {
      university = await prisma.university.create({
        data: { name: data.university },
      });
    }

    // 2. Ensure College exists or create
    let college = await prisma.college.findFirst({
      where: { name: data.college, universityId: university.id },
    });
    
    if (!college) {
      college = await prisma.college.create({
        data: { name: data.college, universityId: university.id },
      });
    }

    // 3. Ensure Branch exists or create
    let branch = await prisma.branch.findUnique({
      where: { name: data.branch },
    });
    
    if (!branch) {
      branch = await prisma.branch.create({
        data: { name: data.branch },
      });
    }

    // 4. Update User Profile
    await prisma.user.update({
      where: { id: (session!.user as { id: string }).id },
      data: {
        universityId: university.id,
        collegeId: college.id,
        branchId: branch.id,
        semester: parseInt(data.semester),
        careerGoal: data.careerGoal,
        learningStyle: data.learningStyle,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to update profile:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
