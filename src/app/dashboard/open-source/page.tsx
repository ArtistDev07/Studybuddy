"use client";

import React, { useState, useEffect } from "react";
import { GitBranch, GitPullRequest, GitCommit, GitMerge, ExternalLink } from "lucide-react";
import { getExternalProfileMetrics } from "@/app/actions/integration.actions";

export default function OpenSourceHubPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMetrics() {
      const data = await getExternalProfileMetrics("mock_user_id");
      setMetrics(data);
      setLoading(false);
    }
    fetchMetrics();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-900 dark:from-slate-200 dark:to-slate-400">
            Open Source Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your open-source contributions and find beginner-friendly issues.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white dark:bg-white dark:hover:bg-gray-200 dark:text-gray-900 rounded-xl text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <GitBranch className="w-4 h-4" />
          Connect GitHub
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-2xl w-full" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <div key={i} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-xl" />)}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
               <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                 <GitCommit className="w-4 h-4" /> Total Commits
               </div>
               <div className="text-3xl font-bold text-gray-900 dark:text-white">
                 {metrics?.github?.totalCommits.toLocaleString()}
               </div>
             </div>
             <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
               <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                 <GitPullRequest className="w-4 h-4" /> Pull Requests
               </div>
               <div className="text-3xl font-bold text-gray-900 dark:text-white">
                 {metrics?.github?.pullRequests}
               </div>
             </div>
             <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
               <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                 <GitMerge className="w-4 h-4" /> Issues Closed
               </div>
               <div className="text-3xl font-bold text-gray-900 dark:text-white">
                 {metrics?.github?.issues}
               </div>
             </div>
             <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-5 shadow-sm text-white">
               <div className="flex items-center gap-2 text-green-100 mb-2">
                 Current Streak
               </div>
               <div className="text-3xl font-bold">
                 {metrics?.github?.streak} days 🔥
               </div>
             </div>
          </div>

          {/* GitHub Heatmap Mock */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm overflow-hidden">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Contribution Activity</h3>
            <div className="flex flex-col gap-2">
               {/* Mocking a heatmap grid */}
               {Array.from({ length: 7 }).map((_, rowIndex) => (
                 <div key={rowIndex} className="flex gap-1">
                   {Array.from({ length: 50 }).map((_, colIndex) => {
                     // Random intensity
                     const intensity = Math.random();
                     let bgClass = "bg-gray-100 dark:bg-gray-700";
                     if (intensity > 0.9) bgClass = "bg-green-600 dark:bg-green-500";
                     else if (intensity > 0.7) bgClass = "bg-green-500 dark:bg-green-600";
                     else if (intensity > 0.5) bgClass = "bg-green-400 dark:bg-green-700";
                     else if (intensity > 0.3) bgClass = "bg-green-300 dark:bg-green-800/50";
                     
                     return (
                       <div key={colIndex} className={`w-3 h-3 rounded-sm ${bgClass}`} />
                     );
                   })}
                 </div>
               ))}
               <div className="flex justify-end items-center gap-2 text-xs text-gray-500 mt-2">
                 <span>Less</span>
                 <div className="flex gap-1">
                   <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-700" />
                   <div className="w-3 h-3 rounded-sm bg-green-300 dark:bg-green-800/50" />
                   <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-700" />
                   <div className="w-3 h-3 rounded-sm bg-green-500 dark:bg-green-600" />
                   <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500" />
                 </div>
                 <span>More</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
