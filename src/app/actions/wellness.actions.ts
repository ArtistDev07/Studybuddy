"use server";

export async function getWellnessStats() {
  return {
    burnoutScore: 35, // 0-100
    studyLifeBalance: 75,
    focusAverage: "85%",
    lastMood: "STRESSED",
    recommendation: "You've been studying for 4 hours straight. Take a 15-minute walk."
  };
}

export async function logMood(mood: string, note: string) {
  return { success: true };
}
