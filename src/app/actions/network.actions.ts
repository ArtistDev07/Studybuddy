"use server";

export async function getMentors() {
  return [
    {
      id: "men_1",
      user: { name: "Aditi Sharma", image: "/avatars/aditi.png" },
      company: "Google",
      role: "Senior Software Engineer",
      expertise: ["System Design", "Frontend", "Career Advice"],
      bio: "I help students crack FAANG interviews and build solid portfolios.",
      hourlyRate: 0 // Free for alumni
    },
    {
      id: "men_2",
      user: { name: "Karan Singh", image: "/avatars/karan.png" },
      company: "Microsoft",
      role: "Product Manager",
      expertise: ["Product Management", "Resume Review", "Startups"],
      bio: "Transitioning from dev to PM? Let's chat.",
      hourlyRate: 500
    }
  ];
}

export async function scheduleMentorshipSession(mentorId: string, date: string) {
  return { success: true, message: "Session scheduled successfully!" };
}
