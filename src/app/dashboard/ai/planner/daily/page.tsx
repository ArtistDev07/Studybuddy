import { Calendar, Clock, BookOpen, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AIDailyPlanner() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-indigo-500" />
            <h1 className="text-3xl font-bold text-white">AI Daily Planner</h1>
          </div>
          <p className="text-slate-400">Your optimized study schedule for today, based on your energy levels and deadlines.</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Morning Block */}
        <div className="relative pl-12 py-4">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-800"></div>
          <div className="absolute left-[11px] top-6 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-slate-950"></div>
          
          <div className="p-6 rounded-2xl bg-slate-900 border border-emerald-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-emerald-500 flex items-center gap-2">
                <Clock className="w-4 h-4" /> 09:00 AM - 11:00 AM
              </span>
              <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded">High Energy</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Data Structures: Dynamic Programming</h3>
            <p className="text-sm text-slate-400 mb-4">You struggle with DP. Tackling this during your peak morning energy window will improve retention by 40%.</p>
            
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-lg transition-colors">Start Focus Session</button>
            </div>
          </div>
        </div>

        {/* Afternoon Block */}
        <div className="relative pl-12 py-4">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-800"></div>
          <div className="absolute left-[11px] top-6 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-slate-950"></div>
          
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-amber-500 flex items-center gap-2">
                <Clock className="w-4 h-4" /> 02:00 PM - 03:30 PM
              </span>
              <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs font-bold rounded">Medium Energy</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">DBMS Assignment 2</h3>
            <p className="text-sm text-slate-400 mb-4">Deadline is approaching tomorrow. This is a low-cognitive task perfect for afternoon slumps.</p>
            
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-lg transition-colors">Start Task</button>
            </div>
          </div>
        </div>

        {/* Evening Block */}
        <div className="relative pl-12 py-4">
          <div className="absolute left-4 top-0 bottom-1/2 w-0.5 bg-slate-800"></div>
          <div className="absolute left-[11px] top-6 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-slate-950"></div>
          
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-blue-500 flex items-center gap-2">
                <Clock className="w-4 h-4" /> 07:00 PM - 08:00 PM
              </span>
              <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded">Review Time</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Active Recall Quiz</h3>
            <p className="text-sm text-slate-400 mb-4">Take a 15-minute quiz on Operating Systems to lock in yesterday's memory.</p>
            
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4" /> Take Quiz
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
