"use client";

import React from "react";
import { Briefcase, Building, BookOpen, Target, Video, CheckCircle2 } from "lucide-react";

export default function PlacementHubPage() {
  const prepCategories = [
    { title: "Aptitude & Reasoning", icon: <Target className="w-6 h-6 text-orange-500" />, progress: 65 },
    { title: "Technical Subjects (OS, DBMS)", icon: <BookOpen className="w-6 h-6 text-blue-500" />, progress: 40 },
    { title: "Coding & DSA", icon: <Briefcase className="w-6 h-6 text-emerald-500" />, progress: 85 },
    { title: "HR Interview Prep", icon: <Building className="w-6 h-6 text-purple-500" />, progress: 20 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400">
            Placement Prep Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Company-specific roadmaps, mock interviews, and technical prep.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Video className="w-4 h-4" /> Schedule Mock Interview
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Roadmap & Categories */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Core Preparation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {prepCategories.map((cat, i) => (
               <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 rounded-2xl hover:shadow-md transition-shadow cursor-pointer group">
                 <div className="flex items-center gap-4 mb-4">
                   <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl group-hover:scale-110 transition-transform">
                     {cat.icon}
                   </div>
                   <h3 className="font-bold text-gray-900 dark:text-white">{cat.title}</h3>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="flex-1 bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                     <div className="bg-gradient-to-r from-orange-400 to-red-500 h-full rounded-full" style={{ width: `${cat.progress}%` }} />
                   </div>
                   <span className="text-xs font-bold text-gray-500">{cat.progress}%</span>
                 </div>
               </div>
             ))}
          </div>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Company-wise Roadmaps</h2>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
             <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
               {["Google", "Microsoft", "Amazon", "TCS", "Infosys"].map(company => (
                 <div key={company} className="min-w-[200px] border border-gray-100 dark:border-gray-700 rounded-xl p-5 hover:border-orange-500/50 cursor-pointer flex flex-col items-center justify-center text-center">
                   <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-full mb-3 flex items-center justify-center">
                     <Building className="w-6 h-6 text-gray-400" />
                   </div>
                   <h4 className="font-bold text-gray-900 dark:text-white mb-1">{company}</h4>
                   <p className="text-xs text-gray-500">12 Modules</p>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Right Col: Readiness & AI Coach */}
        <div className="space-y-6">
           <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-3xl p-6 text-white shadow-lg shadow-orange-500/20">
             <h3 className="font-bold mb-4 flex items-center gap-2">
               <Target className="w-5 h-5 text-orange-200" /> Overall Readiness
             </h3>
             <div className="flex items-end gap-2 mb-2">
               <span className="text-5xl font-black">72</span>
               <span className="text-orange-200 text-lg mb-1">/ 100</span>
             </div>
             <p className="text-sm text-orange-100 mb-6">
               You are highly prepared for entry-level SDE roles. Focus more on HR concepts.
             </p>
             <button className="w-full bg-white text-orange-600 py-2.5 rounded-xl font-bold hover:bg-orange-50 transition-colors">
               Take Assessment
             </button>
           </div>

           <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
             <h3 className="font-bold text-gray-900 dark:text-white mb-4">Upcoming Mock Interviews</h3>
             <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
               <Video className="w-8 h-8 text-gray-400 mx-auto mb-2" />
               <p className="text-sm text-gray-500">No upcoming interviews.</p>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
