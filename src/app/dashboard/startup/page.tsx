"use client";

import React, { useState, useEffect } from "react";
import { Rocket, Lightbulb, Users, LineChart, FileText, Globe } from "lucide-react";
import { getStartups } from "@/app/actions/startup.actions";

export default function StartupHubPage() {
  const [startups, setStartups] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getStartups();
      setStartups(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-400 dark:to-fuchsia-400">
            Startup & Innovation Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Generate ideas, find co-founders, and build your next big venture.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-yellow-300" /> AI Idea Generator
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Quick Tools */}
        <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 hover:border-violet-400 dark:hover:border-violet-500/50 transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
            <Users className="w-6 h-6 text-blue-500 mb-2" />
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Find Co-Founders</h4>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 hover:border-violet-400 dark:hover:border-violet-500/50 transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
            <FileText className="w-6 h-6 text-green-500 mb-2" />
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Pitch Deck Builder</h4>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 hover:border-violet-400 dark:hover:border-violet-500/50 transition-colors cursor-pointer flex flex-col items-center justify-center text-center">
            <LineChart className="w-6 h-6 text-orange-500 mb-2" />
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Market Validation</h4>
          </div>
          <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-2xl p-5 text-white shadow-lg shadow-violet-500/20 cursor-pointer flex flex-col items-center justify-center text-center transform hover:-translate-y-1 transition-all">
            <Rocket className="w-6 h-6 mb-2" />
            <h4 className="font-bold text-sm">Launchpad</h4>
          </div>
        </div>

        {/* My Startups */}
        <div className="md:col-span-2 space-y-6">
           <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Startups</h2>
           
           {startups.length === 0 ? (
             <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-12 text-center">
               <Rocket className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
               <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No startups yet</h3>
               <p className="text-gray-500 max-w-sm mx-auto">
                 Use the AI Idea Generator to brainstorm, or join an existing team looking for co-founders.
               </p>
             </div>
           ) : (
             <div className="space-y-4">
               {startups.map(startup => (
                 <div key={startup.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-bl-full -mr-10 -mt-10" />
                   
                   <div className="flex justify-between items-start mb-4 relative z-10">
                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{startup.name}</h3>
                     <span className="bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                       {startup.stage}
                     </span>
                   </div>
                   
                   <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 max-w-2xl relative z-10">
                     {startup.pitch}
                   </p>
                   
                   <div className="flex items-center gap-4 text-sm text-gray-500 relative z-10">
                     <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> {startup.industry}</span>
                     <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {startup.members.length} Members</span>
                   </div>
                 </div>
               ))}
             </div>
           )}
        </div>

        {/* Connect & Grow */}
        <div className="space-y-6">
           <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
             <h3 className="font-bold text-gray-900 dark:text-white mb-4">Funding & Incubators</h3>
             <div className="space-y-3">
               <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                 <h4 className="font-semibold text-sm mb-1 text-gray-900 dark:text-gray-100">Y Combinator W27</h4>
                 <p className="text-xs text-gray-500">Applications open next month.</p>
               </div>
               <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                 <h4 className="font-semibold text-sm mb-1 text-gray-900 dark:text-gray-100">University Innovation Grant</h4>
                 <p className="text-xs text-gray-500">Up to $10,000 equity-free.</p>
               </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
