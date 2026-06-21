"use server";

import { revalidatePath } from "next/cache";

export async function getOpportunities(filters: any = {}) {
  // Mock data for opportunities
  return [
    {
      id: "opt_1",
      title: "Google Software Engineering Intern 2027",
      type: "INTERNSHIP",
      company: { name: "Google", logoUrl: "/logos/google.png" },
      location: "Bangalore, India",
      workMode: "HYBRID",
      stipendOrSalary: "₹1,00,000 / month",
      deadline: new Date(Date.now() + 86400000 * 30),
      requiredSkills: ["Java", "C++", "Data Structures"],
      url: "https://careers.google.com/students/",
      isActive: true,
    },
    {
      id: "opt_2",
      title: "Microsoft Imagine Cup 2026",
      type: "COMPETITION",
      company: { name: "Microsoft", logoUrl: "/logos/microsoft.png" },
      location: "Global",
      workMode: "REMOTE",
      deadline: new Date(Date.now() + 86400000 * 15),
      requiredSkills: ["AI", "Cloud", "Innovation"],
      url: "https://imaginecup.microsoft.com",
      isActive: true,
    },
    {
      id: "opt_3",
      title: "Smart India Hackathon",
      type: "HACKATHON",
      company: { name: "Govt of India", logoUrl: "/logos/sih.png" },
      location: "Pan India",
      workMode: "HYBRID",
      deadline: new Date(Date.now() + 86400000 * 45),
      requiredSkills: ["Web Dev", "App Dev", "Blockchain"],
      url: "https://sih.gov.in",
      isActive: true,
    },
    {
      id: "opt_4",
      title: "GSoC 2026 - Open Source Contributor",
      type: "OPEN_SOURCE",
      company: { name: "Google Summer of Code", logoUrl: "/logos/gsoc.png" },
      location: "Global",
      workMode: "REMOTE",
      stipendOrSalary: "$1500 - $3000",
      deadline: new Date(Date.now() + 86400000 * 60),
      requiredSkills: ["Git", "Python", "React"],
      url: "https://summerofcode.withgoogle.com/",
      isActive: true,
    }
  ];
}

export async function getRecommendedOpportunities() {
  // Mock AI recommendations based on profile
  return (await getOpportunities()).slice(0, 2);
}

export async function applyForOpportunity(opportunityId: string) {
  // Mock apply logic
  console.log(`Applied for ${opportunityId}`);
  revalidatePath("/dashboard/opportunities");
  return { success: true };
}

export async function getSavedInternships() {
  // Mock saved internships
  return [
    {
      id: "app_1",
      opportunityId: "opt_1",
      status: "SAVED",
      opportunity: {
        title: "Google Software Engineering Intern 2027",
        company: { name: "Google" },
        location: "Bangalore, India",
        workMode: "HYBRID",
      }
    }
  ];
}
