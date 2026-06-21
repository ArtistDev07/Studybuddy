import { Briefcase, Trophy, Code2, LineChart, Target, UserCheck } from "lucide-react";
import ReadinessGauge from "@/components/dashboard/ReadinessGauge";
import CareerRoadmapTimeline from "@/components/dashboard/CareerRoadmapTimeline";

export default function CareerIntelligenceDashboard() {
  const mockMilestones: any[] = [
    { id: "1", title: "Master HTML, CSS & Basic JS", description: "Completed 5 projects.", status: "COMPLETED" },
    { id: "2", title: "Frontend Frameworks (React/Next.js)", description: "Currently building e-commerce clone.", status: "ACTIVE" },
    { id: "3", title: "Backend & Databases (Node/SQL)", description: "Build scalable APIs and design relational databases.", status: "LOCKED" },
    { id: "4", title: "System Design Basics", description: "Understand caching, load balancing, and microservices.", status: "LOCKED" },
    { id: "5", title: "Data Structures & Algorithms", description: "Solve top 100 interview questions.", status: "LOCKED" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="w-8 h-8 text-blue-500" />
            <h1 className="text-3xl font-bold text-white">Career Intelligence</h1>
          </div>
          <p className="text-slate-400">Your path to becoming a <span className="text-white font-bold">Full Stack Engineer</span>.</p>
        </div>
        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors">
          Change Career Goal
        </button>
      </div>

      {/* Readiness Scores */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <ReadinessGauge score={45} label="Placement Readiness" icon={Trophy} color="blue" />
        <ReadinessGauge score={60} label="Coding Readiness" icon={Code2} color="emerald" />
        <ReadinessGauge score={30} label="Resume Readiness" icon={UserCheck} color="purple" />
        <ReadinessGauge score={25} label="Interview Readiness" icon={Target} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Roadmap Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">AI Career Roadmap</h3>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                2/5 Milestones Completed
              </span>
            </div>
            <CareerRoadmapTimeline milestones={mockMilestones} />
          </div>
        </div>

        {/* Skill Gap Analyzer */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">Skill Gap Analyzer</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-300">React.js</span>
                  <span className="text-sm font-bold text-emerald-400">Industry Standard Met</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-300">System Design</span>
                  <span className="text-sm font-bold text-rose-400">Major Gap</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-rose-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                </div>
                <button className="mt-3 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
                  + Add to Learning Plan
                </button>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-300">Data Structures</span>
                  <span className="text-sm font-bold text-amber-400">In Progress</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">Solve 25 more medium problems to reach standard.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
