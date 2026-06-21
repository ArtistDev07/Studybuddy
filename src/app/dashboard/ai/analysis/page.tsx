import { Activity, AlertTriangle, CheckCircle2, TrendingUp, HelpCircle } from "lucide-react";

export default function AIAnalysisDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-8 h-8 text-cyan-500" />
            <h1 className="text-3xl font-bold text-white">AI Performance Analysis</h1>
          </div>
          <p className="text-slate-400">Deep diagnostic insights based on your quizzes, attendance, and study habits.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Readiness Scores */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-slate-400 font-medium mb-2">Exam Readiness</p>
          <div className="flex items-end gap-2">
            <h2 className="text-4xl font-black text-white">72<span className="text-xl text-slate-500">%</span></h2>
            <TrendingUp className="w-6 h-6 text-emerald-500 mb-1" />
          </div>
        </div>
        
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-slate-400 font-medium mb-2">Placement Readiness</p>
          <div className="flex items-end gap-2">
            <h2 className="text-4xl font-black text-white">45<span className="text-xl text-slate-500">%</span></h2>
            <TrendingUp className="w-6 h-6 text-emerald-500 mb-1" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-slate-400 font-medium mb-2">Burnout Risk</p>
          <div className="flex items-end gap-2">
            <h2 className="text-4xl font-black text-rose-500">High</h2>
            <AlertTriangle className="w-6 h-6 text-rose-500 mb-1" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-slate-400 font-medium mb-2">Backlog Risk</p>
          <div className="flex items-end gap-2">
            <h2 className="text-4xl font-black text-emerald-500">Low</h2>
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-1" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strengths & Weaknesses */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/20">
            <h3 className="text-xl font-bold text-white mb-6">Topic Mastery Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div>
                <h4 className="flex items-center gap-2 text-emerald-400 font-bold mb-4">
                  <CheckCircle2 className="w-5 h-5" /> Strong Topics
                </h4>
                <div className="space-y-3">
                  {["ER Diagrams (DBMS)", "OSI Model (Networks)", "Arrays & Strings (DSA)"].map((topic, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-emerald-500/20">
                      <span className="text-sm font-medium text-slate-200">{topic}</span>
                      <span className="text-xs font-bold text-emerald-500">85%+</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div>
                <h4 className="flex items-center gap-2 text-rose-400 font-bold mb-4">
                  <AlertTriangle className="w-5 h-5" /> Needs Attention
                </h4>
                <div className="space-y-3">
                  {["Normal Forms (DBMS)", "Dynamic Programming (DSA)", "Subnetting (Networks)"].map((topic, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-rose-500/20">
                      <span className="text-sm font-medium text-slate-200">{topic}</span>
                      <span className="text-xs font-bold text-rose-500">&lt;40%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Action Plan */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">Recommended Actions</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <p className="text-sm text-slate-300 font-medium mb-3">
                  You are struggling with Normal Forms. Take a 15-minute conceptual quiz to identify specific gaps.
                </p>
                <button className="w-full py-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold rounded-lg transition-colors">
                  Take Normalization Quiz
                </button>
              </div>

              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <p className="text-sm text-slate-300 font-medium mb-3">
                  Burnout risk detected. Consider reducing your daily study goal from 4 hours to 2.5 hours this week.
                </p>
                <button className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-colors">
                  Adjust Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
