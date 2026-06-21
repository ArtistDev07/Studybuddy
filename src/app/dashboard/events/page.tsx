"use client";

import React, { useState, useEffect } from "react";
import { Calendar, MapPin, Users, Clock, Share2, Plus, ArrowRight } from "lucide-react";
import { getEvents } from "@/app/actions/event.actions";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getEvents();
      setEvents(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
         <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400">
             Events & Workshops
           </h1>
           <p className="text-gray-600 dark:text-gray-400 mt-1">Discover campus events, tech talks, and global conferences.</p>
         </div>
         <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm flex items-center gap-2 transition-colors">
           <Plus className="w-4 h-4" /> Host Event
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((evt) => (
          <div key={evt.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col">
            <div className="h-48 overflow-hidden relative">
              <img src={evt.coverUrl} alt={evt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-lg text-sm font-bold text-gray-900 dark:text-white shadow-sm">
                {evt.type}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4 line-clamp-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                {evt.title}
              </h3>
              
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6 flex-1">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-pink-500" />
                  <span className="font-medium text-gray-900 dark:text-gray-200">{evt.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-pink-500" />
                  <span>{evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-pink-500" />
                  <span>{evt.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-pink-500" />
                  <span>{evt.attendees} attending</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                {evt.isRegistered ? (
                  <button className="flex-1 py-2.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold rounded-xl cursor-default text-sm">
                    Registered ✓
                  </button>
                ) : (
                  <button className="flex-1 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 font-bold rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                    Register <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <button className="p-2.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
