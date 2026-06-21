import { BarChart3, LineChart, PieChart, Target, Zap } from "lucide-react";

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white">Focus Analytics</h1>
        <p className="text-slate-400 mt-1">Deep insights into your learning patterns and performance.</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-900/10 border border-blue-500/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Total Focus Time</p>
              <h2 className="text-3xl font-bold text-white">124 <span className="text-lg text-slate-500 font-normal">hrs</span></h2>
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-900/10 border border-purple-500/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Average Daily Study</p>
              <h2 className="text-3xl font-bold text-white">3.2 <span className="text-lg text-slate-500 font-normal">hrs</span></h2>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-900/10 border border-emerald-500/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <BarChart3 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Overall Productivity</p>
              <h2 className="text-3xl font-bold text-white">87<span className="text-lg text-slate-500 font-normal">%</span></h2>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 min-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Weekly Focus Trends</h3>
            <LineChart className="w-5 h-5 text-slate-500" />
          </div>
          <div className="flex-1 flex items-center justify-center h-64 border-2 border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-500 font-medium">Line Chart Visualization</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 min-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Subject Distribution</h3>
            <PieChart className="w-5 h-5 text-slate-500" />
          </div>
          <div className="flex-1 flex items-center justify-center h-64 border-2 border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-500 font-medium">Pie Chart Visualization</p>
          </div>
        </div>
      </div>
    </div>
  );
}
