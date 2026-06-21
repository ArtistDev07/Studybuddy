"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getCommunityPosts(category?: string) {
  try {
    const posts = await prisma.communityPost.findMany({
      where: category ? { category } : undefined,
      include: {
        user: { select: { name: true, image: true } },
        _count: { select: { comments: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return posts.map(post => ({
      id: post.id,
      title: post.title,
      content: post.content,
      category: post.category,
      upvotes: post.upvotes,
      views: post.views,
      user: post.user || { name: "Anonymous", image: null },
      createdAt: post.createdAt,
      commentsCount: post._count.comments,
    }));
  } catch (error) {
    console.error("Failed to fetch community posts:", error);
    return [];
  }
}

export async function createCommunityPost(data: { title: string; content: string; category: string }) {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }
  const userId = (session!.user as { id: string }).id;

  try {
    await prisma.communityPost.create({
      data: {
        userId,
        title: data.title,
        content: data.content,
        category: data.category || "General",
      }
    });
    revalidatePath("/dashboard/community");
    revalidatePath("/dashboard/feed");
    return { success: true };
  } catch (error) {
    console.error("Failed to create post:", error);
    return { success: false, error: "Failed to create post" };
  }
}
