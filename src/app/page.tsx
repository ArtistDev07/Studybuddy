import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, Rocket, Trophy } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="z-10 max-w-4xl text-center space-y-8">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">StudyBuddy</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          India&apos;s most advanced, AI-driven educational ecosystem built exclusively for Engineering College Students.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link 
            href="/auth/login" 
            className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/dashboard" 
            className="flex items-center gap-2 bg-slate-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-700 transition-all border border-slate-700"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>

      {/* Feature grid */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-4 gap-6 mt-24 max-w-6xl w-full">
        {[
          { icon: BookOpen, title: "Dynamic Syllabus", desc: "Always synced with your branch and semester." },
          { icon: BrainCircuit, title: "AI Analytics", desc: "Predicts burnout and weak subjects." },
          { icon: Trophy, title: "Gamification", desc: "Earn XP, badges, and climb the leaderboard." },
          { icon: Rocket, title: "Career Ecosystem", desc: "Resume builder, ATS checker, and placements." },
        ].map((feat, i) => (
          <div key={i} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl hover:border-blue-500/50 transition-colors">
            <feat.icon className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
            <p className="text-slate-400 text-sm">{feat.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
