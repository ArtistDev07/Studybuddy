"use client";

import React from "react";
import { UserCircle, ShieldCheck, Link as LinkIcon, BadgeCheck, Timeline, Award } from "lucide-react";

export default function DigitalIdentityPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Header Profile Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/10 to-purple-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden shrink-0 bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center">
          <UserCircle className="w-20 h-20 text-white opacity-80" />
        </div>
        
        <div className="relative z-10 flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Yogesh</h1>
            <ShieldCheck className="w-6 h-6 text-blue-500" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
            B.Tech Computer Science @ University of Technology (2026)
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1.5 text-sm font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full">
              <LinkIcon className="w-4 h-4" /> yogesh-dev.vercel.app
            </span>
            <span className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-full">
              <BadgeCheck className="w-4 h-4" /> Top 5% Coder
            </span>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Verified Credentials */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" /> Verified Credentials
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-500">UoT</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white">University Enrollment</h4>
                <p className="text-xs text-gray-500">Verified via .edu email</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-lg flex items-center justify-center">
                <Github className="w-6 h-6 text-gray-500" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white">GitHub Global Campus</h4>
                <p className="text-xs text-gray-500">Student Developer Pack</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Digital Badges */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-purple-500" /> Digital Badges
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center text-center gap-2 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 p-1 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center">
                   <span className="text-2xl">🔥</span>
                </div>
              </div>
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">30 Day Streak</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 p-1 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center">
                   <span className="text-2xl">🧠</span>
                </div>
              </div>
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">DSA Master</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function CheckCircle(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
}
function Github(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>;
}
