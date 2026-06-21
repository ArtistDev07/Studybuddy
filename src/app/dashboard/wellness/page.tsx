"use client";

import React, { useState, useEffect } from "react";
import { HeartPulse, Battery, Moon, Sun, Coffee, Smile, Activity } from "lucide-react";
import { getWellnessStats } from "@/app/actions/wellness.actions";

export default function WellnessPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const data = await getWellnessStats();
      setStats(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 flex items-center gap-3">
          <HeartPulse className="w-8 h-8 text-teal-500" /> Student Wellness
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Track your study-life balance and avoid burnout with AI insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Burnout Score */}
         <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Battery className="w-5 h-5 text-red-500" /> Burnout Risk
            </h3>
            <div className="relative w-32 h-32 my-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-gray-100 dark:text-gray-700" />
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="351.8" strokeDashoffset={351.8 - (351.8 * (stats?.burnoutScore || 0)) / 100} className="text-red-500" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-black text-gray-900 dark:text-white">{stats?.burnoutScore}%</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">Your burnout risk is currently low. Keep it up!</p>
         </div>

         {/* Study-Life Balance */}
         <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-500" /> Study-Life Balance
            </h3>
            <div className="relative w-32 h-32 my-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-gray-100 dark:text-gray-700" />
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="351.8" strokeDashoffset={351.8 - (351.8 * (stats?.studyLifeBalance || 0)) / 100} className="text-teal-500" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-black text-gray-900 dark:text-white">{stats?.studyLifeBalance}</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">Good balance. You are sleeping and resting adequately.</p>
         </div>

         {/* AI Recommendation */}
         <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl p-6 shadow-lg text-white flex flex-col justify-center">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Coffee className="w-6 h-6 text-teal-100" /> AI Recommendation
            </h3>
            <p className="text-lg font-medium leading-relaxed mb-6 flex-1">
              "{stats?.recommendation}"
            </p>
            <button className="w-full bg-white text-teal-700 py-3 rounded-xl font-bold hover:bg-teal-50 transition-colors shadow-sm">
              Start 15m Break Timer
            </button>
         </div>
      </div>

      {/* Mood Check-in */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm">
         <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Daily Mood Check-in</h2>
         <div className="flex flex-wrap gap-4">
            <button className="flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/10 transition-all group">
              <span className="text-4xl group-hover:scale-110 transition-transform">😄</span>
              <span className="font-semibold text-gray-600 dark:text-gray-300 group-hover:text-green-600 dark:group-hover:text-green-400">Great</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group">
              <span className="text-4xl group-hover:scale-110 transition-transform">😐</span>
              <span className="font-semibold text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">Okay</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-orange-400 dark:hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all group">
              <span className="text-4xl group-hover:scale-110 transition-transform">🥱</span>
              <span className="font-semibold text-gray-600 dark:text-gray-300 group-hover:text-orange-600 dark:group-hover:text-orange-400">Tired</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-red-400 dark:hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group">
              <span className="text-4xl group-hover:scale-110 transition-transform">😫</span>
              <span className="font-semibold text-gray-600 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400">Stressed</span>
            </button>
         </div>
      </div>
    </div>
  );
}
