"use client";

import React, { useState, useEffect } from "react";
import { Trophy, Medal, Star, Flame, Target } from "lucide-react";
import { getLeaderboard } from "@/app/actions/gamification.actions";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getLeaderboard();
      setLeaderboard(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-yellow-400 dark:to-amber-500 mb-2">
          Global Leaderboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Top students across the ecosystem based on XP earned this month.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-12 items-end">
         {/* Rank 2 */}
         <div className="flex flex-col items-center">
           <div className="w-16 h-16 rounded-full bg-gray-200 border-4 border-gray-300 shadow-md mb-3"></div>
           <div className="bg-gradient-to-t from-gray-300 to-gray-100 dark:from-gray-700 dark:to-gray-600 w-24 h-32 rounded-t-lg flex flex-col items-center justify-end pb-4 shadow-lg">
             <span className="text-gray-600 dark:text-gray-300 font-black text-2xl">2</span>
             <span className="text-xs font-bold text-gray-500 mt-1">4320 XP</span>
           </div>
         </div>

         {/* Rank 1 */}
         <div className="flex flex-col items-center z-10">
           <Trophy className="w-12 h-12 text-yellow-500 mb-2 fill-current" />
           <div className="w-20 h-20 rounded-full bg-yellow-100 border-4 border-yellow-400 shadow-xl mb-3"></div>
           <div className="bg-gradient-to-t from-yellow-500 to-yellow-300 dark:from-yellow-600 dark:to-yellow-500 w-28 h-40 rounded-t-lg flex flex-col items-center justify-end pb-4 shadow-2xl">
             <span className="text-yellow-900 dark:text-yellow-100 font-black text-3xl">1</span>
             <span className="text-xs font-bold text-yellow-800 dark:text-yellow-200 mt-1">4500 XP</span>
           </div>
         </div>

         {/* Rank 3 */}
         <div className="flex flex-col items-center">
           <div className="w-16 h-16 rounded-full bg-orange-100 border-4 border-orange-300 shadow-md mb-3"></div>
           <div className="bg-gradient-to-t from-orange-300 to-orange-200 dark:from-orange-800 dark:to-orange-700 w-24 h-24 rounded-t-lg flex flex-col items-center justify-end pb-4 shadow-lg">
             <span className="text-orange-800 dark:text-orange-200 font-black text-2xl">3</span>
             <span className="text-xs font-bold text-orange-700 dark:text-orange-300 mt-1">4100 XP</span>
           </div>
         </div>
      </div>

      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm overflow-hidden">
        {leaderboard.map((user, idx) => (
          <div key={idx} className={`flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700/50 transition-colors ${user.isMe ? "bg-yellow-50 dark:bg-yellow-900/10" : "hover:bg-gray-50 dark:hover:bg-gray-700/50"}`}>
             <div className="w-8 font-bold text-center text-gray-500">
               {idx + 1}
             </div>
             <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0"></div>
             <div className="flex-1 font-bold text-gray-900 dark:text-white flex items-center gap-2">
               {user.name} {user.isMe && <span className="text-xs bg-yellow-500 text-white px-2 py-0.5 rounded-full">YOU</span>}
             </div>
             <div className="font-bold text-gray-900 dark:text-gray-300">
               {user.score} <span className="text-xs text-gray-500 font-normal">XP</span>
             </div>
          </div>
        ))}
      </div>

    </div>
  );
}
