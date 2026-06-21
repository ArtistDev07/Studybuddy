import React from "react";

export default function SkillRadarChart() {
  // A simplified placeholder for a radar chart. 
  // In a full production app, you would use Recharts or Chart.js for this.
  // We'll create a visually appealing SVG representation.
  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900 border border-slate-800 w-full h-64">
       <div className="relative w-48 h-48">
          {/* Background Web */}
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            {/* Base Grid */}
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="#1e293b" strokeWidth="1"/>
            <polygon points="50,20 80,35 80,65 50,80 20,65 20,35" fill="none" stroke="#1e293b" strokeWidth="1"/>
            <polygon points="50,35 65,42.5 65,57.5 50,65 35,57.5 35,42.5" fill="none" stroke="#1e293b" strokeWidth="1"/>
            
            {/* Axis Lines */}
            <line x1="50" y1="50" x2="50" y2="5" stroke="#1e293b" strokeWidth="1" />
            <line x1="50" y1="50" x2="95" y2="27.5" stroke="#1e293b" strokeWidth="1" />
            <line x1="50" y1="50" x2="95" y2="72.5" stroke="#1e293b" strokeWidth="1" />
            <line x1="50" y1="50" x2="50" y2="95" stroke="#1e293b" strokeWidth="1" />
            <line x1="50" y1="50" x2="5" y2="72.5" stroke="#1e293b" strokeWidth="1" />
            <line x1="50" y1="50" x2="5" y2="27.5" stroke="#1e293b" strokeWidth="1" />

            {/* Data Polygon (Simulating Student Skill Levels) */}
            <polygon points="50,25 75,30 85,60 50,75 25,65 20,35" fill="rgba(99, 102, 241, 0.3)" stroke="#6366f1" strokeWidth="2" className="animate-pulse" />
          </svg>

          {/* Labels */}
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">Frontend</span>
          <span className="absolute top-[20%] -right-8 text-[10px] font-bold text-slate-400">Backend</span>
          <span className="absolute bottom-[20%] -right-8 text-[10px] font-bold text-slate-400">Database</span>
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">DevOps</span>
          <span className="absolute bottom-[20%] -left-6 text-[10px] font-bold text-slate-400">System Design</span>
          <span className="absolute top-[20%] -left-4 text-[10px] font-bold text-slate-400">Algorithms</span>
       </div>
    </div>
  );
}
