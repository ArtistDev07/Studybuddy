import { Target, Zap, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function AIQuizDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-8 h-8 text-rose-500" />
            <h1 className="text-3xl font-bold text-white">AI Quiz Generator</h1>
          </div>
          <p className="text-slate-400">Generate custom quizzes instantly from your syllabus or notes to test your knowledge.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Generate New Quiz Form Placeholder */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-rose-500/5">
          <h2 className="text-2xl font-bold text-white mb-6">Create New Quiz</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Select Subject</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 appearance-none">
                <option>Database Management Systems</option>
                <option>Artificial Intelligence</option>
                <option>Computer Networks</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Select Unit / Topic</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 appearance-none">
                <option>Unit 2: Relational Model</option>
                <option>Unit 3: SQL Queries</option>
                <option>All Topics (Full Subject)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Difficulty</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 appearance-none">
                  <option>Medium (Standard)</option>
                  <option>Easy (Beginner)</option>
                  <option>Hard (GATE Level)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Questions</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 appearance-none">
                  <option>10 Questions</option>
                  <option>20 Questions</option>
                  <option>50 Questions (Mock Test)</option>
                </select>
              </div>
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.3)] transition-all">
              <Zap className="w-5 h-5 fill-current" />
              Generate Magic Quiz
            </button>
          </div>
        </div>

        {/* Recent Quizzes & Stats */}
        <div className="space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-slate-400 text-sm font-medium mb-1">Average Score</p>
              <h3 className="text-3xl font-black text-white">78<span className="text-xl text-slate-500 font-medium">%</span></h3>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-slate-400 text-sm font-medium mb-1">Quizzes Taken</p>
              <h3 className="text-3xl font-black text-white">14</h3>
            </div>
          </div>

          {/* Recent Quizzes */}
          <div>
            <div className="flex items-center justify-between mb-4 px-1">
              <h2 className="text-lg font-bold text-white">Recent Quizzes</h2>
              <button className="text-sm font-medium text-rose-400 hover:text-rose-300">View All</button>
            </div>
            <div className="space-y-3">
              {[
                { title: "DBMS Unit 1 Basics", score: "8/10", date: "2 days ago", color: "emerald" },
                { title: "AI Search Algorithms", score: "5/10", date: "5 days ago", color: "rose" },
                { title: "Computer Networks OSI Model", score: "9/10", date: "1 week ago", color: "emerald" },
              ].map((quiz, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-lg text-slate-400 group-hover:text-rose-400 transition-colors">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-0.5">{quiz.title}</h4>
                      <p className="text-xs text-slate-500">{quiz.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`font-black text-${quiz.color}-400`}>{quiz.score}</span>
                    <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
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
