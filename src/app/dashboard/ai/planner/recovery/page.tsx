import { AlertTriangle, TrendingUp, ShieldAlert, Zap } from "lucide-react";

export default function AIRecoveryPlanner() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="w-8 h-8 text-rose-500" />
            <h1 className="text-3xl font-bold text-white">Backlog Recovery Plan</h1>
          </div>
          <p className="text-slate-400">Emergency AI plan to clear your Operating Systems backlog before the next semester.</p>
        </div>
        <div className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 rounded-xl">
          <span className="text-sm font-bold text-rose-400">High Priority</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <h3 className="text-sm font-medium text-slate-400 mb-2">Required Daily Time</h3>
          <p className="text-3xl font-black text-white flex items-end gap-2">
            45<span className="text-lg text-slate-500 font-medium">mins</span>
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <h3 className="text-sm font-medium text-slate-400 mb-2">Target Date</h3>
          <p className="text-3xl font-black text-white flex items-end gap-2">
            Nov 15
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <h3 className="text-sm font-medium text-slate-400 mb-2">Success Probability</h3>
          <p className="text-3xl font-black text-emerald-500 flex items-end gap-2">
            82<span className="text-lg text-emerald-500/50 font-medium">%</span>
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-900/20 to-slate-900 border border-rose-500/20">
          <h3 className="text-xl font-bold text-white mb-6">Your 3-Week Recovery Roadmap</h3>
          
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-rose-500 mb-1 block">WEEK 1: THE FOUNDATION</span>
                <h4 className="font-bold text-white">Process Management & Threads</h4>
                <p className="text-sm text-slate-400">Clear 3 chapters of notes + 1 PYQ.</p>
              </div>
              <button className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold rounded-lg transition-colors">Start Week 1</button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 opacity-60 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 mb-1 block">WEEK 2: THE BOTTLENECK</span>
                <h4 className="font-bold text-slate-300">Memory Management & Paging</h4>
                <p className="text-sm text-slate-500">Your historical weak point. Allocated double time.</p>
              </div>
              <span className="text-sm font-bold text-slate-600">Locked</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 opacity-60 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 mb-1 block">WEEK 3: THE FINISH LINE</span>
                <h4 className="font-bold text-slate-300">File Systems & Mock Exams</h4>
                <p className="text-sm text-slate-500">2 full mock exams required to guarantee clearance.</p>
              </div>
              <span className="text-sm font-bold text-slate-600">Locked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
