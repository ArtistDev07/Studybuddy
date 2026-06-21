"use client";

import React from "react";
import { CheckCircle2, Circle, Lock } from "lucide-react";

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: "COMPLETED" | "ACTIVE" | "LOCKED";
}

interface CareerRoadmapTimelineProps {
  milestones: Milestone[];
}

export default function CareerRoadmapTimeline({ milestones }: CareerRoadmapTimelineProps) {
  return (
    <div className="relative pl-8 space-y-8">
      {/* Vertical Line */}
      <div className="absolute top-4 bottom-4 left-[15px] w-[2px] bg-slate-800"></div>

      {milestones.map((milestone, i) => (
        <div key={milestone.id} className="relative group">
          {/* Timeline Node */}
          <div className="absolute -left-[41px] top-1">
            {milestone.status === "COMPLETED" && (
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
            {milestone.status === "ACTIVE" && (
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 ring-4 ring-slate-900 animate-pulse">
                <Circle className="w-4 h-4 fill-current" />
              </div>
            )}
            {milestone.status === "LOCKED" && (
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
            )}
          </div>

          {/* Content Card */}
          <div className={`p-5 rounded-2xl border transition-all ${
            milestone.status === "COMPLETED" ? "bg-slate-900 border-emerald-500/20" :
            milestone.status === "ACTIVE" ? "bg-slate-800/80 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]" :
            "bg-slate-900/50 border-slate-800 opacity-60"
          }`}>
            <h3 className={`text-lg font-bold mb-1 ${
              milestone.status === "COMPLETED" ? "text-emerald-400" :
              milestone.status === "ACTIVE" ? "text-blue-400" :
              "text-slate-400"
            }`}>
              {milestone.title}
            </h3>
            <p className="text-sm text-slate-400">{milestone.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
