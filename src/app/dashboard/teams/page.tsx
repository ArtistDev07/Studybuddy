"use client";

import React, { useState, useEffect } from "react";
import { Users, Layout, Calendar, Settings, Plus, CheckSquare } from "lucide-react";
import { getMyTeams, getTeamTasks } from "@/app/actions/team.actions";

export default function TeamsPage() {
  const [teams, setTeams] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const t = await getMyTeams();
      setTeams(t);
      if(t.length > 0) {
        const tsks = await getTeamTasks(t[0].id);
        setTasks(tsks);
      }
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
         <div>
           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Teams Workspace</h1>
           <p className="text-gray-500">Collaborate on projects, hackathons, and assignments.</p>
         </div>
         <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm flex items-center gap-2 transition-colors">
           <Plus className="w-4 h-4" /> Create Team
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         {/* Team List Sidebar */}
         <div className="space-y-4">
           {teams.map((team, idx) => (
             <div key={team.id} className={`p-4 rounded-2xl cursor-pointer border transition-all ${idx === 0 ? "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/50 shadow-sm" : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-indigo-300"}`}>
               <div className="flex justify-between items-start mb-2">
                 <h3 className="font-bold text-gray-900 dark:text-white">{team.name}</h3>
                 <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${team.role === 'LEADER' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 'bg-gray-100 text-gray-600 dark:bg-gray-700'}`}>
                   {team.role}
                 </span>
               </div>
               <p className="text-xs text-gray-500 mb-3">{team.description}</p>
               <div className="flex items-center text-xs text-gray-500 font-medium">
                 <Users className="w-3.5 h-3.5 mr-1" /> {team.members} members
               </div>
             </div>
           ))}
         </div>

         {/* Main Team Workspace */}
         <div className="lg:col-span-3 space-y-6">
           {/* Navbar */}
           <div className="flex gap-1 bg-white dark:bg-gray-800 p-1 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-x-auto custom-scrollbar">
             <button className="flex-1 py-2 text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg flex items-center justify-center gap-2">
               <Layout className="w-4 h-4" /> Board
             </button>
             <button className="flex-1 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg flex items-center justify-center gap-2 transition-colors">
               <CheckSquare className="w-4 h-4" /> Tasks
             </button>
             <button className="flex-1 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg flex items-center justify-center gap-2 transition-colors">
               <Calendar className="w-4 h-4" /> Milestone
             </button>
             <button className="flex-1 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg flex items-center justify-center gap-2 transition-colors">
               <Settings className="w-4 h-4" /> Settings
             </button>
           </div>

           {/* Kanban Mock */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800">
               <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-between">
                 To Do <span className="bg-gray-200 dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full">1</span>
               </h4>
               {tasks.filter(t => t.status === "TODO").map(t => (
                 <div key={t.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm cursor-grab hover:border-indigo-300">
                   <p className="font-medium text-sm text-gray-900 dark:text-white mb-3">{t.title}</p>
                   <div className="flex items-center justify-between text-xs text-gray-500">
                     <span className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md font-medium">{t.assignee}</span>
                   </div>
                 </div>
               ))}
             </div>
             <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800">
               <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-between">
                 In Progress <span className="bg-gray-200 dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full">1</span>
               </h4>
               {tasks.filter(t => t.status === "IN_PROGRESS").map(t => (
                 <div key={t.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm cursor-grab border-l-4 border-l-blue-500">
                   <p className="font-medium text-sm text-gray-900 dark:text-white mb-3">{t.title}</p>
                   <div className="flex items-center justify-between text-xs text-gray-500">
                     <span className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md font-medium">{t.assignee}</span>
                   </div>
                 </div>
               ))}
             </div>
             <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800">
               <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-between">
                 Done <span className="bg-gray-200 dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full">1</span>
               </h4>
               {tasks.filter(t => t.status === "DONE").map(t => (
                 <div key={t.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm cursor-grab border-l-4 border-l-green-500 opacity-75">
                   <p className="font-medium text-sm text-gray-900 dark:text-white mb-3 line-through">{t.title}</p>
                   <div className="flex items-center justify-between text-xs text-gray-500">
                     <span className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md font-medium">{t.assignee}</span>
                   </div>
                 </div>
               ))}
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}
