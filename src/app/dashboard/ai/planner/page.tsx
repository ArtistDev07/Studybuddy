import { BrainCircuit, Calendar as CalendarIcon, Sparkles, BookOpen } from "lucide-react";

export default function StudyPlannerDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900/50 to-violet-900/50 p-8 rounded-3xl border border-indigo-500/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <h1 className="text-3xl font-bold text-white">AI Study Planner</h1>
          </div>
          <p className="text-indigo-200 max-w-xl">
            Our AI analyzes your syllabus, upcoming exams, and learning pace to generate the perfect study schedule.
          </p>
        </div>
        <button className="relative z-10 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]">
          Generate New Plan
        </button>
        
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Plan */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-blue-400" />
            Today's Optimal Plan
          </h2>
          
          <div className="space-y-4">
            {[
              { time: "10:00 AM - 11:30 AM", subject: "Database Systems", topic: "Normalization (1NF, 2NF, 3NF)", type: "Learn" },
              { time: "02:00 PM - 03:00 PM", subject: "Database Systems", topic: "Practice SQL Queries", type: "Practice" },
              { time: "04:30 PM - 06:00 PM", subject: "Artificial Intelligence", topic: "A* Search Algorithm", type: "Learn" },
              { time: "08:00 PM - 08:30 PM", subject: "Revision", topic: "Quick Flashcards", type: "Review" }
            ].map((slot, i) => (
              <div key={i} className="flex gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-colors group">
                <div className="w-32 flex-shrink-0 text-sm font-medium text-slate-400 border-r border-slate-800 flex items-center">
                  {slot.time}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                      {slot.type}
                    </span>
                    <span className="text-sm font-medium text-slate-300">{slot.subject}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{slot.topic}</h3>
                </div>
                <div className="flex items-center">
                  <button className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 hover:bg-indigo-500 hover:text-white flex items-center justify-center transition-all">
                    <BookOpen className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-purple-400" />
              AI Insights
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <h4 className="text-sm font-bold text-purple-400 mb-1">Attention Required</h4>
                <p className="text-sm text-slate-300">You scored 45% in the last AI quiz. We've allocated extra time for Search Algorithms this week.</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <h4 className="text-sm font-bold text-emerald-400 mb-1">On Track</h4>
                <p className="text-sm text-slate-300">Your Database Systems progress is 15% ahead of schedule. Great job!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
