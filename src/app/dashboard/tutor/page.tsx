import { Bot, Code2, Beaker, FileSpreadsheet } from "lucide-react";
import AITutorChatInterface from "@/components/dashboard/AITutorChatInterface";

export default function AITutorDashboard() {
  const initialMessages = [
    {
      id: "1",
      role: "assistant" as const,
      content: "Hello! I am your AI Tutor. I see you're currently studying Database Management Systems and preparing for a Mid-Term. How can I help you today?"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Bot className="w-8 h-8 text-indigo-500" />
            <h1 className="text-3xl font-bold text-white">AI Tutor</h1>
          </div>
          <p className="text-slate-400">Context-aware intelligence ready to explain concepts, review code, and prep you for vivas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Context Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Select Mode</h3>
          
          <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-left transition-colors">
            <Bot className="w-5 h-5" />
            <div>
              <div className="font-bold">Concept Explainer</div>
              <div className="text-xs opacity-70">General doubts & theory</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-left transition-colors">
            <Code2 className="w-5 h-5" />
            <div>
              <div className="font-bold">Code Reviewer</div>
              <div className="text-xs opacity-70">Debug projects & scripts</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-left transition-colors">
            <Beaker className="w-5 h-5" />
            <div>
              <div className="font-bold">Lab Assistant</div>
              <div className="text-xs opacity-70">Practical experiment help</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-left transition-colors">
            <FileSpreadsheet className="w-5 h-5" />
            <div>
              <div className="font-bold">Viva Prep</div>
              <div className="text-xs opacity-70">Simulated oral exams</div>
            </div>
          </button>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <AITutorChatInterface initialMessages={initialMessages} />
        </div>
      </div>
    </div>
  );
}
