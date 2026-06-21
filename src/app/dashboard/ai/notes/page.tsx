import { FileText, Sparkles, Upload, Wand2, Download, Copy } from "lucide-react";

export default function AINotesDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-emerald-500" />
            <h1 className="text-3xl font-bold text-white">AI Notes Generator</h1>
          </div>
          <p className="text-slate-400">Instantly generate smart summaries, flashcards, and study notes from your syllabus or uploaded files.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Input Form */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-emerald-500/5">
          <h2 className="text-xl font-bold text-white mb-6">Generate Notes</h2>
          
          <div className="space-y-6">
            {/* Input Type Toggle */}
            <div className="flex p-1 bg-slate-950 rounded-xl">
              <button className="flex-1 py-2.5 rounded-lg bg-slate-800 text-white font-medium text-sm shadow">
                From Syllabus
              </button>
              <button className="flex-1 py-2.5 rounded-lg text-slate-400 hover:text-white font-medium text-sm transition-colors">
                Upload File
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Select Subject</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 appearance-none">
                <option>Artificial Intelligence</option>
                <option>Database Management Systems</option>
                <option>Computer Networks</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Topic to Summarize</label>
              <input 
                type="text" 
                placeholder="e.g. Heuristic Search Techniques" 
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Output Format</label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 rounded-xl border border-emerald-500/50 bg-emerald-500/10 cursor-pointer">
                  <input type="radio" name="format" defaultChecked className="text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500" />
                  <span className="text-sm font-medium text-emerald-100">Detailed Notes</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800 cursor-pointer transition-colors">
                  <input type="radio" name="format" className="text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500" />
                  <span className="text-sm font-medium text-slate-300">Flashcards</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800 cursor-pointer transition-colors">
                  <input type="radio" name="format" className="text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500" />
                  <span className="text-sm font-medium text-slate-300">Mind Map</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800 cursor-pointer transition-colors">
                  <input type="radio" name="format" className="text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500" />
                  <span className="text-sm font-medium text-slate-300">Key Formulas</span>
                </label>
              </div>
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">
              <Wand2 className="w-5 h-5" />
              Generate Smart Notes
            </button>
          </div>
        </div>

        {/* Right Column: Output Preview */}
        <div className="flex flex-col h-full rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
            <h3 className="font-bold text-white">Generated Notes</h3>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Copy className="w-4 h-4" />
              </button>
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Placeholder Empty State */}
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <Sparkles className="w-12 h-12 text-slate-600 mb-4" />
              <h4 className="text-lg font-medium text-slate-400 mb-2">Awaiting your prompt...</h4>
              <p className="text-sm text-slate-500 max-w-xs">Select a topic and format to generate high-quality study notes instantly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
