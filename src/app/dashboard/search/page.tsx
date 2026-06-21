import { Search, Book, FileText, Video, ChevronRight, Hash } from "lucide-react";

export default function GlobalSearchPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-4">Global Search</h1>
        <p className="text-slate-400">Search across subjects, notes, videos, and syllabus topics instantly.</p>
      </div>

      {/* Main Search Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="e.g. Relational Algebra, Dijkstra's Algorithm, DBMS PYQ 2024..."
          className="block w-full pl-16 pr-6 py-5 bg-slate-900 border-2 border-slate-800 rounded-3xl text-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-2xl"
          autoFocus
        />
        <div className="absolute inset-y-0 right-4 flex items-center">
          <kbd className="hidden sm:inline-block px-3 py-1.5 text-xs font-semibold text-slate-400 bg-slate-800 rounded-lg border border-slate-700">
            Enter
          </kbd>
        </div>
      </div>

      {/* Filters / Categories */}
      <div className="flex flex-wrap gap-3 justify-center">
        {['All Results', 'Subjects', 'Topics', 'Notes', 'Videos', 'PYQs'].map((filter, i) => (
          <button key={i} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
            i === 0 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-600 hover:text-white'
          }`}>
            {filter}
          </button>
        ))}
      </div>

      {/* Results Area */}
      <div className="space-y-6 pt-8">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-bold text-white">Suggested Results</h2>
          <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400">4 items</span>
        </div>

        <div className="space-y-3">
          {/* Result 1 - Topic */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <Hash className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400">Topic</span>
                  <span className="text-xs font-medium text-slate-500">DBMS • Unit 2</span>
                </div>
                <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">Relational Algebra Operations</h3>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
          </div>

          {/* Result 2 - Subject */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Book className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400">Subject</span>
                  <span className="text-xs font-medium text-slate-500">CS302 • Semester 5</span>
                </div>
                <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">Database Management Systems</h3>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
          </div>

          {/* Result 3 - Note */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400">Note</span>
                  <span className="text-xs font-medium text-slate-500">DBMS • PDF</span>
                </div>
                <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">Relational Calculus Complete Notes</h3>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
          </div>

          {/* Result 4 - Video */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400">Video</span>
                  <span className="text-xs font-medium text-slate-500">DBMS • 45 mins</span>
                </div>
                <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">Understanding 3NF & BCNF</h3>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
          </div>

        </div>
      </div>
    </div>
  );
}
