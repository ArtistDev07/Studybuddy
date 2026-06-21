"use client";

import React from "react";
import { FolderGit2, Star, GitFork, ExternalLink, GitBranch, Plus } from "lucide-react";

export default function ProjectShowcasePage() {
  const projects = [
    {
      id: "proj_1",
      title: "StudyBuddy Platform",
      description: "An AI-powered academic and career acceleration ecosystem for engineering students.",
      tags: ["Next.js", "TypeScript", "Prisma", "Gemini API"],
      stars: 120,
      forks: 34,
      repoUrl: "https://github.com/mock",
      demoUrl: "https://studybuddy.mock",
    },
    {
      id: "proj_2",
      title: "Decentralized Voting System",
      description: "A secure blockchain-based voting application using Ethereum smart contracts.",
      tags: ["Solidity", "React", "Web3.js", "Ethereum"],
      stars: 45,
      forks: 12,
      repoUrl: "https://github.com/mock2",
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Project Showcase
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Display your best work. Analyzed by AI for recruiters.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 flex flex-col hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-500/50 transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                <FolderGit2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {proj.title}
              </h3>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-1">
              {proj.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {proj.tags.map(tag => (
                <span key={tag} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-md font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
               <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
                 <div className="flex items-center gap-1.5 hover:text-blue-500 cursor-pointer">
                   <Star className="w-4 h-4" /> {proj.stars}
                 </div>
                 <div className="flex items-center gap-1.5 hover:text-blue-500 cursor-pointer">
                   <GitFork className="w-4 h-4" /> {proj.forks}
                 </div>
               </div>
               <div className="flex items-center gap-2">
                 {proj.repoUrl && (
                   <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-gray-900 rounded-lg transition-colors">
                     <GitBranch className="w-4 h-4" />
                   </a>
                 )}
                 {proj.demoUrl && (
                   <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-colors">
                     <ExternalLink className="w-4 h-4" />
                   </a>
                 )}
               </div>
            </div>
          </div>
        ))}

        {/* Sync Widget */}
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer min-h-[250px]">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mb-4">
            <GitBranch className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-2">Sync from GitHub</h3>
          <p className="text-sm text-gray-500 max-w-[200px]">
            Automatically import and evaluate your repositories.
          </p>
        </div>
      </div>
    </div>
  );
}
