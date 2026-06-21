import { PlayCircle, CheckCircle, FileText, BrainCircuit, MessageSquare, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function UnitDetailsPage({ params }: { params: { subjectId: string, unitId: string } }) {
  // Mock data for the unit
  const unit = {
    title: "Relational Data Model",
    unitNumber: 2,
    description: "Learn about relational algebra, calculus, and ER to Relational mapping.",
    progress: 60,
    topics: [
      { title: "Relational Model Concepts", duration: "15 min", completed: true, type: "video" },
      { title: "Relational Constraints", duration: "20 min", completed: true, type: "video" },
      { title: "Relational Algebra Basic Operations", duration: "45 min", completed: false, type: "interactive" },
      { title: "ER to Relational Mapping", duration: "30 min", completed: false, type: "video" },
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Navigation Breadcrumb */}
      <Link href={`/dashboard/subjects/${params.subjectId}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to Subject
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Unit {unit.unitNumber}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{unit.title}</h1>
          <p className="text-slate-400 max-w-2xl">{unit.description}</p>
        </div>
        
        <div className="w-full md:w-64 p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-300 font-medium">Unit Progress</span>
            <span className="text-emerald-400 font-bold">{unit.progress}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${unit.progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Topics List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4 px-1">Learning Modules</h2>
          
          <div className="space-y-3">
            {unit.topics.map((topic, i) => (
              <div key={i} className={`p-4 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                topic.completed 
                  ? 'bg-slate-900/50 border-slate-800' 
                  : 'bg-slate-900 border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/50'
              }`}>
                <div className="flex items-center gap-4">
                  {topic.completed ? (
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                      <PlayCircle className="w-5 h-5 ml-0.5" />
                    </div>
                  )}
                  <div>
                    <h3 className={`font-bold ${topic.completed ? 'text-slate-400' : 'text-slate-200 group-hover:text-white transition-colors'}`}>
                      {topic.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="uppercase tracking-wider font-medium">{topic.type}</span>
                      <span>•</span>
                      <span>{topic.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-indigo-900/40 to-slate-900 border border-indigo-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <BrainCircuit className="w-32 h-32 text-indigo-400" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-indigo-500 rounded-xl text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">AI Unit Tutor</h3>
              </div>
              
              <p className="text-sm text-indigo-200 mb-6 leading-relaxed">
                Stuck on Relational Algebra? Ask the AI Tutor to explain concepts simply or generate practice questions.
              </p>
              
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-200 transition-colors text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Explain concept simply
                  </div>
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-200 transition-colors text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Generate summary notes
                  </div>
                </button>
              </div>
              
              <div className="mt-6 pt-6 border-t border-indigo-500/20">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask a question..." 
                    className="w-full bg-slate-950/50 border border-indigo-500/30 rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder:text-indigo-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
