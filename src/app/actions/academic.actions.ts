"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Fetch Academic Progress (CGPA, Credits, etc.)
export async function getAcademicProgress() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: (session!.user as { id: string }).id },
      include: {
        enrollments: {
          include: { subject: true }
        },
        internalMarks: true,
        exams: true,
      }
    });

    if (!user) return { success: false, error: "User not found" };

    return { success: true, data: user };
  } catch (error) {
    console.error("Failed to fetch academic progress:", error);
    return { success: false, error: "Failed to fetch academic progress" };
  }
}

// Fetch Subjects for the current semester
export async function getSemesterSubjects() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: (session!.user as { id: string }).id },
      select: { branchId: true, semester: true }
    });

    if (!user?.branchId || !user?.semester) {
      return { success: false, error: "Academic profile incomplete" };
    }

    const subjects = await prisma.subject.findMany({
      where: {
        branchId: user.branchId,
        semester: user.semester
      },
      include: {
        syllabus: { include: { topics: true } }
      }
    });

    return { success: true, data: subjects };
  } catch (error) {
    console.error("Failed to fetch subjects:", error);
    return { success: false, error: "Failed to fetch subjects" };
  }
}

// Get subject details
export async function getSubjectDetails(subjectId: string) {
  try {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        syllabus: {
          include: { topics: true }
        },
        materials: true,
        assignments: true,
        practicals: true
      }
    });
    return { success: true, data: subject };
  } catch (error) {
    return { success: false, error: "Failed to fetch subject details" };
  }
}
