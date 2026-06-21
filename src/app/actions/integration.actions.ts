"use server";

export async function getExternalProfileMetrics(userId: string) {
  // Mock data for external platform metrics (GitHub, LeetCode, etc)
  return {
    github: {
      totalCommits: 1245,
      pullRequests: 34,
      issues: 12,
      topLanguages: ["TypeScript", "Python", "Rust"],
      streak: 15,
      url: "https://github.com/mockuser"
    },
    leetcode: {
      solved: 342,
      easy: 150,
      medium: 150,
      hard: 42,
      rating: 1654,
      globalRank: "top 12%",
      url: "https://leetcode.com/mockuser"
    },
    certifications: [
      {
        id: "cert_1",
        provider: "Google Cloud Skills Boost",
        name: "Associate Cloud Engineer",
        issuedAt: new Date(Date.now() - 86400000 * 120),
        url: "https://cloudskillsboost.google/public_profiles/mock",
        badgeUrl: "/badges/gcp-ace.png"
      },
      {
        id: "cert_2",
        provider: "Coursera",
        name: "Machine Learning Specialization",
        issuedAt: new Date(Date.now() - 86400000 * 300),
        url: "https://coursera.org/verify/mock",
        badgeUrl: "/badges/coursera-ml.png"
      }
    ]
  };
}
