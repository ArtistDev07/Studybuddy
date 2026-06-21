"use client";

import React, { useState, useEffect } from "react";
import { Code2, Play, Flame, Trophy, Calendar, CheckCircle, Clock } from "lucide-react";
import { getCodingChallenges } from "@/app/actions/coding.actions";

export default function CodingPracticeCenterPage() {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getCodingChallenges();
      setChallenges(data);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
            Coding Center
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Master Data Structures & Algorithms, solve daily challenges, and review code.
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-xl font-bold">
            <Flame className="w-5 h-5 fill-current" /> 12 Day Streak
          </div>
          <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
            <Trophy className="w-4 h-4" /> Contests
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Practice Problems</h2>
            <select className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm">
              <option>All Topics</option>
              <option>Arrays</option>
              <option>Strings</option>
              <option>Dynamic Programming</option>
            </select>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1,2,3].map(i => <div key={i} className="h-20 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Title</th>
                    <th className="p-4 font-medium">Difficulty</th>
                    <th className="p-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {challenges.map(chal => (
                    <tr key={chal.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                      <td className="p-4">
                        {chal.status === "ACCEPTED" ? (
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600" />
                        )}
                      </td>
                      <td className="p-4 font-medium text-gray-900 dark:text-white">
                        {chal.title}
                        <div className="text-xs text-gray-500 font-normal mt-0.5">{chal.topic}</div>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          chal.difficulty === "EASY" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                          chal.difficulty === "MEDIUM" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                          "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        }`}>
                          {chal.difficulty}
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-colors">
                          <Play className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden">
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                 <Calendar className="w-5 h-5 text-emerald-200" />
                 <h3 className="font-bold text-lg">Daily Challenge</h3>
               </div>
               <h4 className="text-2xl font-bold mb-1 mt-4">Merge Intervals</h4>
               <p className="text-emerald-100 text-sm mb-6">Medium • Array, Sorting</p>
               <button className="w-full bg-white text-emerald-600 py-2.5 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
                 Solve Now
               </button>
             </div>
             <Code2 className="absolute -bottom-4 -right-4 w-32 h-32 text-emerald-400/20 transform rotate-12" />
          </div>

          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Analytics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Easy</span>
                  <span className="font-bold text-green-500">45 / 150</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-1/3" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Medium</span>
                  <span className="font-bold text-yellow-500">20 / 300</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full w-[10%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Hard</span>
                  <span className="font-bold text-red-500">2 / 100</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full w-[2%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
