"use client";

import React from "react";
import { Trophy, Users, Calendar, ArrowRight, Code2 } from "lucide-react";

export default function HackathonsHubPage() {
  const hackathons = [
    {
      id: "hack_1",
      title: "Smart India Hackathon 2026",
      status: "LIVE",
      teamSize: "4-6",
      deadline: "2026-08-15",
      theme: "Tech for Good",
      participants: 12500,
    },
    {
      id: "hack_2",
      title: "Google GenAI Hackathon",
      status: "UPCOMING",
      teamSize: "2-4",
      deadline: "2026-09-01",
      theme: "Artificial Intelligence",
      participants: 4500,
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">
            Hackathon Center
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Find teams, build projects, and win global competitions.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-purple-500/20 flex items-center gap-2">
          <Users className="w-4 h-4" />
          Find a Team
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Featured Hackathons
          </h2>
          
          {hackathons.map(hack => (
            <div key={hack.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-purple-300 dark:hover:border-purple-500/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 dark:bg-purple-500/10 rounded-bl-full -mr-10 -mt-10" />
              
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                  hack.status === 'LIVE' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 animate-pulse'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                }`}>
                  {hack.status}
                </span>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  {hack.participants.toLocaleString()} joined
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{hack.title}</h3>
              
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-gray-400" />
                  {hack.theme}
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gray-400" />
                  Team: {hack.teamSize}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  Deadline: {new Date(hack.deadline).toLocaleDateString()}
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 flex justify-end">
                <button className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                  View & Register <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: AI Assistant & Teams */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden shadow-lg shadow-purple-500/20">
             <div className="relative z-10">
               <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                 ✨ AI Hackathon Assistant
               </h3>
               <p className="text-purple-100 text-sm mb-4 leading-relaxed">
                 Need an idea? Struggling with a bug during a live hackathon? Your AI mentor is here to help you win.
               </p>
               <button className="w-full bg-white text-purple-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-purple-50 transition-colors">
                 Start Brainstorming
               </button>
             </div>
             {/* Decorative circles */}
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl translate-x-1/2 -translate-y-1/2" />
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">My Teams</h3>
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
              <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">You haven't joined any teams yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
