"use server";

export async function getGamificationStats() {
  return {
    level: 14,
    xp: 4500,
    nextLevelXp: 5000,
    coins: 1250,
    currentStreak: 12,
    longestStreak: 45,
    rank: "Diamond Student"
  };
}

export async function getQuests() {
  return [
    { id: "q1", title: "Complete 2 DSA Questions", type: "DAILY", reward: 50, progress: 1, total: 2 },
    { id: "q2", title: "Help a student in Community", type: "DAILY", reward: 20, progress: 0, total: 1 },
    { id: "q3", title: "Study for 10 hours this week", type: "WEEKLY", reward: 500, progress: 4, total: 10 }
  ];
}

export async function getLeaderboard() {
  return [
    { rank: 1, name: "Yogesh", score: 4500, isMe: true },
    { rank: 2, name: "Priya Sharma", score: 4320, isMe: false },
    { rank: 3, name: "Aman Gupta", score: 4100, isMe: false },
    { rank: 4, name: "Rahul Verma", score: 3800, isMe: false },
    { rank: 5, name: "Sneha Reddy", score: 3500, isMe: false },
  ];
}
