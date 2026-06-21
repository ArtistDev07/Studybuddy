import { Activity, TrendingUp, ChevronUp, ChevronDown } from "lucide-react";

export default function PerformanceAnalyticsDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-8 h-8 text-rose-500" />
            <h1 className="text-3xl font-bold text-white">Performance Analytics</h1>
          </div>
          <p className="text-slate-400">Deep dive into your academic growth and historical trends.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-sm font-medium text-slate-400 mb-2">Predicted CGPA</p>
          <div className="flex items-end gap-3">
            <h2 className="text-4xl font-black text-white">8.4<span className="text-xl text-slate-500">/10</span></h2>
            <div className="flex items-center text-emerald-500 mb-1 font-bold text-sm">
              <ChevronUp className="w-4 h-4" /> 0.2
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-sm font-medium text-slate-400 mb-2">Semester Rank Prediction</p>
          <div className="flex items-end gap-3">
            <h2 className="text-4xl font-black text-white">Top 15<span className="text-xl text-slate-500">%</span></h2>
            <div className="flex items-center text-emerald-500 mb-1 font-bold text-sm">
              <ChevronUp className="w-4 h-4" /> 5%
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-sm font-medium text-slate-400 mb-2">Backlog Risk</p>
          <div className="flex items-end gap-3">
            <h2 className="text-4xl font-black text-rose-500">12<span className="text-xl text-rose-500/50">%</span></h2>
            <div className="flex items-center text-rose-500 mb-1 font-bold text-sm">
              <ChevronUp className="w-4 h-4" /> 2%
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Due to low attendance in Operating Systems.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-6">Subject Comparison</h3>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-300">Database Management Systems</span>
                <span className="text-sm font-bold text-emerald-400">Strong</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-300">Computer Networks</span>
                <span className="text-sm font-bold text-blue-400">Average</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-300">Operating Systems</span>
                <span className="text-sm font-bold text-rose-400">Weak</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="bg-rose-500 h-3 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">CGPA Trend</h3>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          
          <div className="h-48 flex items-end justify-between gap-2">
            {[7.2, 7.5, 7.4, 7.8, 8.1, 8.4].map((gpa, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                <span className="text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">{gpa}</span>
                <div 
                  className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 rounded-t-lg transition-colors border-t border-emerald-500"
                  style={{ height: `${(gpa / 10) * 100}%` }}
                ></div>
                <span className="text-xs font-medium text-slate-500">Sem {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
