import { Brain, Target, Zap, Clock, BookOpen, BrainCircuit } from "lucide-react";
import ReadinessGauge from "@/components/dashboard/ReadinessGauge";
import SkillRadarChart from "@/components/dashboard/SkillRadarChart";

export default function StudentIntelligenceDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BrainCircuit className="w-8 h-8 text-indigo-500" />
            <h1 className="text-3xl font-bold text-white">Student Intelligence Engine</h1>
          </div>
          <p className="text-slate-400">Your evolving AI profile based on learning behavior and performance.</p>
        </div>
        <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
          </div>
          <span className="text-sm font-bold text-indigo-400">AI Syncing Active</span>
        </div>
      </div>

      {/* Core Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ReadinessGauge score={85} label="Learning Speed" icon={Zap} color="emerald" />
        <ReadinessGauge score={72} label="Retention" icon={Brain} color="blue" />
        <ReadinessGauge score={91} label="Focus Score" icon={Target} color="purple" />
        <ReadinessGauge score={64} label="Consistency" icon={Clock} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 lg:col-span-1 flex flex-col items-center">
          <h3 className="text-lg font-bold text-white w-full mb-6">Skill Mastery Matrix</h3>
          <SkillRadarChart />
        </div>

        {/* Intelligence Insights */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 h-full">
            <h3 className="text-xl font-bold text-white mb-6">AI Behavioral Insights</h3>
            
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">Peak Productivity Window</h4>
                  <p className="text-sm text-slate-400 mt-1">Your highest focus scores (91%) are recorded between 10:00 PM and 1:00 AM. AI has optimized your planner to schedule tough subjects during this window.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">Learning Style: Visual-Active</h4>
                  <p className="text-sm text-slate-400 mt-1">You retain 40% more information when practicing with interactive quizzes rather than reading notes. Recommendations have been adjusted.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">Consistency Gap Detected</h4>
                  <p className="text-sm text-slate-400 mt-1">Your study habits drop sharply on weekends. The AI has generated micro-goals (15 mins/day) for Saturday/Sunday to maintain your streak.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
