import { Timer, CheckCircle, Target, Flame } from "lucide-react";

export default async function ProductivityDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Productivity Center</h1>
          <p className="text-slate-400 mt-1">Manage your time, habits, and goals.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pomodoro Timer */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-500/10 text-rose-400 rounded-lg">
                  <Timer className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white">Focus Timer</h2>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative w-64 h-64 flex items-center justify-center rounded-full border-4 border-slate-800 before:absolute before:inset-0 before:rounded-full before:border-4 before:border-rose-500 before:border-t-transparent before:border-r-transparent before:rotate-45">
                <div className="text-center">
                  <span className="text-6xl font-black text-white tabular-nums tracking-tight">25:00</span>
                  <p className="text-slate-400 mt-2 font-medium tracking-widest uppercase text-sm">Focus Mode</p>
                </div>
              </div>
              
              <div className="flex gap-4 mt-10">
                <button className="px-8 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition-colors">
                  Start Session
                </button>
                <button className="px-8 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors">
                  Break
                </button>
              </div>
            </div>
          </div>

          {/* Daily Goals */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
             <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white">Daily Goals</h2>
              </div>
              <button className="text-sm font-medium text-blue-400 hover:text-blue-300">Add Goal</button>
            </div>
            
            <div className="space-y-3">
              {[
                { title: "Complete Database System Assignment", completed: false },
                { title: "Watch AI Unit 2 Video Lecture", completed: true },
                { title: "Solve 5 LeetCode Questions", completed: false }
              ].map((goal, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-800/50">
                  <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${goal.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600 hover:border-slate-500'}`}>
                    {goal.completed && <CheckCircle className="w-4 h-4 text-white" />}
                  </button>
                  <span className={`flex-1 font-medium ${goal.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {goal.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Streaks & Stats */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 border border-orange-500/20">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-orange-500/20 text-orange-400 rounded-full mb-4">
                <Flame className="w-10 h-10" />
              </div>
              <h3 className="text-4xl font-black text-white mb-1">12</h3>
              <p className="text-orange-200 font-medium tracking-wide">Day Study Streak</p>
            </div>
          </div>
          
          {/* Habit Tracker */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">Habits</h2>
            </div>
            
            <div className="space-y-4">
              {[
                { name: "Read 10 Pages", progress: 70 },
                { name: "Drink Water", progress: 100 },
                { name: "Code for 1 Hour", progress: 40 }
              ].map((habit, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300 font-medium">{habit.name}</span>
                    <span className="text-slate-500">{habit.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${habit.progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${habit.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
