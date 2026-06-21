"use server";

import { prisma } from "@/lib/prisma";

export async function getMaterialsForSubject(subjectId: string) {
  try {
    const materials = await prisma.material.findMany({
      where: { subjectId },
      orderBy: { createdAt: 'desc' }
    });
    
    return { success: true, data: materials };
  } catch (error) {
    return { success: false, error: "Failed to fetch materials" };
  }
}

export async function searchGlobal(query: string) {
  // Simple mock search functionality for demo
  return {
    success: true,
    data: {
      subjects: [],
      materials: [],
      topics: []
    }
  };
}
