import { 
  BookOpen, 
  Flame, 
  Target, 
  Trophy,
  ArrowUpRight,
  Clock
} from "lucide-react";

export default function DashboardOverview() {
  const stats = [
    { name: "Current CGPA", value: "8.5", change: "+0.2", icon: Trophy, color: "from-amber-400 to-orange-500" },
    { name: "Study Streak", value: "14 Days", change: "Personal Best", icon: Flame, color: "from-orange-400 to-red-500" },
    { name: "Focus Hours", value: "32h", change: "This Week", icon: Clock, color: "from-indigo-400 to-cyan-500" },
    { name: "Goal Progress", value: "78%", change: "On Track", icon: Target, color: "from-emerald-400 to-teal-500" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
        <p className="text-slate-400">Here&apos;s a summary of your academic progress.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-6 relative overflow-hidden group hover:border-slate-700/50 transition-colors duration-300">
            <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-300`} />
            
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10 shadow-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 flex items-center bg-emerald-400/10 px-2 py-1 rounded-full">
                {stat.change}
                <ArrowUpRight className="h-3 w-3 ml-1" />
              </span>
            </div>
            
            <div>
              <p className="text-sm font-medium text-slate-400">{stat.name}</p>
              <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Current Subjects</h2>
              <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View All</button>
            </div>
            
            <div className="space-y-4">
              {[
                { name: "Data Structures", progress: 65, nextClass: "Today, 10:00 AM", instructor: "Dr. Smith" },
                { name: "Operating Systems", progress: 42, nextClass: "Tomorrow, 2:00 PM", instructor: "Prof. Johnson" },
                { name: "Computer Networks", progress: 88, nextClass: "Wednesday, 11:30 AM", instructor: "Dr. Williams" },
              ].map((subject) => (
                <div key={subject.name} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 flex items-center justify-between hover:bg-slate-800/50 transition-colors duration-200">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                      <BookOpen className="h-6 w-6 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{subject.name}</h3>
                      <p className="text-sm text-slate-400">{subject.nextClass} • {subject.instructor}</p>
                    </div>
                  </div>
                  
                  <div className="w-32 hidden sm:block">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-indigo-400 font-medium">{subject.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Predictions */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />
            
            <h2 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
                AI Insights
              </span>
            </h2>

            <div className="space-y-6 relative z-10">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Exam Readiness</span>
                  <span className="text-emerald-400">85%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Burnout Risk</span>
                  <span className="text-orange-400">Medium</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-red-400 rounded-full" style={{ width: '45%' }} />
                </div>
                <p className="text-xs text-slate-500 mt-2">Consider taking a 15-minute break after your next session.</p>
              </div>

              <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <h4 className="text-sm font-medium text-violet-300 mb-1">Focus Area</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your performance in Operating Systems is lagging. Dedicate 2 hours this weekend to catch up on the latest module.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
