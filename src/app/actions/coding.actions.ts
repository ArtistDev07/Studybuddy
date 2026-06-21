"use server";

export async function getCodingChallenges() {
  return [
    {
      id: "chal_1",
      title: "Two Sum",
      difficulty: "EASY",
      topic: "Arrays & Hashing",
      description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
      status: "ACCEPTED"
    },
    {
      id: "chal_2",
      title: "Reverse Linked List",
      difficulty: "EASY",
      topic: "Linked List",
      description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
      status: "UNATTEMPTED"
    },
    {
      id: "chal_3",
      title: "Longest Substring Without Repeating Characters",
      difficulty: "MEDIUM",
      topic: "Sliding Window",
      description: "Given a string s, find the length of the longest substring without repeating characters.",
      status: "UNATTEMPTED"
    }
  ];
}

export async function submitCode(challengeId: string, code: string, language: string) {
  return {
    status: "ACCEPTED",
    runtime: "45ms",
    memory: "42MB",
    feedback: "Optimal solution. O(n) time complexity and O(n) space complexity."
  };
}
