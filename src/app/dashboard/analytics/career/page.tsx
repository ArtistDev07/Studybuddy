"use client";

import React from "react";
import { BarChart3, TrendingUp, Users, Target } from "lucide-react";

export default function CareerAnalyticsPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          Career Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your placement readiness and application performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold text-gray-600 dark:text-gray-400 text-sm">Applications</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">12</p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            <h3 className="font-semibold text-gray-600 dark:text-gray-400 text-sm">Interviews</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">3</p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-emerald-500" />
            <h3 className="font-semibold text-gray-600 dark:text-gray-400 text-sm">Profile Views</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">142</p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-rose-500" />
            <h3 className="font-semibold text-gray-600 dark:text-gray-400 text-sm">Avg ATS Score</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">85%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 min-h-[300px] flex items-center justify-center">
           <p className="text-gray-500">Placement Readiness Chart Mock</p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 min-h-[300px] flex items-center justify-center">
           <p className="text-gray-500">Application Funnel Mock</p>
        </div>
      </div>
    </div>
  );
}
