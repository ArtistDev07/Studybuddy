"use server";

export async function getMyTeams() {
  return [
    {
      id: "team_1",
      name: "SIH Hackathon Team",
      description: "Building a decentralized voting app.",
      members: 4,
      role: "LEADER",
      nextMilestone: "MVP Delivery",
      milestoneDate: "Aug 15"
    },
    {
      id: "team_2",
      name: "Final Year Project",
      description: "AI-based Academic Assistant.",
      members: 3,
      role: "MEMBER",
      nextMilestone: "Literature Review",
      milestoneDate: "Sep 1"
    }
  ];
}

export async function getTeamTasks(teamId: string) {
  return [
    { id: "t_1", title: "Design Figma Mockups", assignee: "Priya", status: "DONE" },
    { id: "t_2", title: "Setup Next.js & Tailwind", assignee: "Yogesh", status: "IN_PROGRESS" },
    { id: "t_3", title: "Write Smart Contracts", assignee: "Aman", status: "TODO" }
  ];
}
