"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "dummy_key" });

export async function generateQuiz(subjectId: string, topic: string, difficulty: string) {
  if (!process.env.GEMINI_API_KEY) {
    // Graceful fallback if no API key is provided
    return {
      success: true,
      data: {
        title: `${topic} Quiz (${difficulty}) - MOCK`,
        questions: [{ text: "Mock question? API Key missing.", options: ["A"], correctOption: 0, explanation: "" }]
      }
    };
  }

  try {
    const prompt = `Generate a ${difficulty} level quiz about ${topic}. Return ONLY a JSON object with 'title' and 'questions' array. Each question must have 'text', 'options' (array of 4 strings), 'correctOption' (index 0-3), and 'explanation' (string).`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    
    if (!response.text) throw new Error("No response");
    const data = JSON.parse(response.text);
    return { success: true, data };
  } catch (error) {
    console.error("AI Generation failed:", error);
    return { success: false, error: "Failed to generate AI Quiz" };
  }
}

export async function chatWithTutor(message: string, history: any[] = []) {
  if (!process.env.GEMINI_API_KEY) {
    return { success: true, text: "I'm your mock AI tutor. Please configure GEMINI_API_KEY for real responses!" };
  }

  try {
    const chatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: "You are an expert academic tutor for engineering students."
      }
    });

    const response = await chatSession.sendMessage({ message });
    return { success: true, text: response.text };
  } catch (error) {
    console.error("Tutor chat failed:", error);
    return { success: false, error: "Failed to reach AI Tutor" };
  }
}

export async function getAIPredictions() {
  const session = await getServerSession(authOptions);
  if (!(session?.user as { id?: string })?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const profile = await prisma.aIPredictionProfile.findUnique({
      where: { userId: (session!.user as { id: string }).id }
    });
    
    return { success: true, data: profile };
  } catch (error) {
    return { success: false, error: "Failed to fetch predictions" };
  }
}
