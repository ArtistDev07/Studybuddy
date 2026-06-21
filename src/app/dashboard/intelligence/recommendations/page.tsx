import { Sparkles, PlayCircle, BookOpen, Trophy, Code2 } from "lucide-react";

export default function AIRecommendationsDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-amber-500" />
            <h1 className="text-3xl font-bold text-white">AI Recommendations</h1>
          </div>
          <p className="text-slate-400">Curated resources based on your skill gaps and career goals.</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Top Recommendation */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Top Match for You</h2>
          <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 relative overflow-hidden group cursor-pointer hover:border-indigo-500/50 transition-all">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-amber-500 text-black text-xs font-black rounded-full">
                98% MATCH
              </span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Advanced React Patterns</h3>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                You have mastered basic React, but your AI profile detected a gap in custom hooks and state management during your last quiz. This course will bridge that gap.
              </p>
              <button className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-colors flex items-center gap-2">
                <PlayCircle className="w-5 h-5" /> Start Learning
              </button>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-indigo-500/10 blur-3xl rounded-full group-hover:bg-indigo-500/20 transition-all"></div>
          </div>
        </div>

        {/* Hackathons & Competitions */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Recommended Hackathons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Trophy className="w-6 h-6" />
                </div>
                <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs font-bold rounded">In 2 weeks</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Smart India Hackathon 2024</h4>
              <p className="text-sm text-slate-400 mb-4">Your Web Development skills perfectly align with the UI/UX problem statements.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-blue-400">
                Register Now &rarr;
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs font-bold rounded">Note</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">OS Memory Management Notes</h4>
              <p className="text-sm text-slate-400 mb-4">Based on your recent low score in OS Unit 3, review these highly-rated notes.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                View Notes &rarr;
              </div>
            </div>

             <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs font-bold rounded">Video</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Dijkstra's Algorithm Visualized</h4>
              <p className="text-sm text-slate-400 mb-4">Prepare for your upcoming Data Structures lab exam with this 15-minute video.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-rose-400">
                Watch Video &rarr;
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
