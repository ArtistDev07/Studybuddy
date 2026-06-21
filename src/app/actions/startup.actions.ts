"use server";

export async function getStartups() {
  return [
    {
      id: "start_1",
      name: "EduTechAI",
      pitch: "AI-powered personalized tutoring for K-12 students.",
      industry: "EdTech",
      stage: "MVP",
      websiteUrl: "https://edutechai.example.com",
      members: [
        { role: "Founder & CEO", user: { name: "Yogesh" } }
      ]
    }
  ];
}

export async function generateStartupIdea(interests: string[]) {
  // Mock AI generated idea
  return {
    name: "SkillSwap",
    pitch: "A decentralized platform for peer-to-peer skill exchange among university students using blockchain for reputation.",
    industry: "EdTech / Web3"
  };
}
