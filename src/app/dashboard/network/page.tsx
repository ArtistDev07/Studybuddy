"use client";

import React, { useState, useEffect } from "react";
import { Users, Search, MessageCircle, CalendarDays, Star, MapPin } from "lucide-react";
import { getMentors } from "@/app/actions/network.actions";

export default function MentorNetworkPage() {
  const [mentors, setMentors] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getMentors();
      setMentors(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Header section with search */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-xl flex flex-col items-center text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
         
         <div className="relative z-10 max-w-2xl">
           <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Mentor & Alumni Network</h1>
           <p className="text-blue-200 text-lg mb-8">
             Connect with industry experts, book 1:1 sessions, and accelerate your career.
           </p>
           
           <div className="flex w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2">
             <div className="flex-1 flex items-center px-4">
               <Search className="w-5 h-5 text-blue-200 mr-3" />
               <input 
                 type="text" 
                 placeholder="Search by company, role, or skill..." 
                 className="w-full bg-transparent border-none outline-none text-white placeholder-blue-300 text-lg"
               />
             </div>
             <button className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
               Find Mentors
             </button>
           </div>
         </div>
      </div>

      {/* Recommended Mentors Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500 fill-current" /> Recommended for you
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map(mentor => (
            <div key={mentor.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 hover:shadow-xl transition-all group flex flex-col">
               <div className="flex items-start justify-between mb-4">
                 <div className="flex items-center gap-4">
                   <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-xl overflow-hidden shadow-inner">
                     {mentor.user.image ? (
                       <img src={mentor.user.image} alt={mentor.user.name} className="w-full h-full object-cover" />
                     ) : (
                       mentor.user.name.charAt(0)
                     )}
                   </div>
                   <div>
                     <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                       {mentor.user.name}
                     </h3>
                     <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                       {mentor.role} @ <span className="text-gray-900 dark:text-gray-200">{mentor.company}</span>
                     </p>
                   </div>
                 </div>
               </div>

               <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                 "{mentor.bio}"
               </p>

               <div className="flex flex-wrap gap-2 mb-6">
                 {mentor.expertise.slice(0, 3).map((skill: string) => (
                   <span key={skill} className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-lg">
                     {skill}
                   </span>
                 ))}
               </div>

               <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                 <button className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                   <CalendarDays className="w-4 h-4" /> Book
                 </button>
                 <button className="p-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-xl transition-colors">
                   <MessageCircle className="w-4 h-4" />
                 </button>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
