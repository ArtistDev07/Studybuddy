import React from "react";

interface ReadinessGaugeProps {
  score: number;
  label: string;
  icon: React.ElementType;
  color: "emerald" | "blue" | "rose" | "amber" | "purple";
}

const colorMap = {
  emerald: "text-emerald-500 stroke-emerald-500",
  blue: "text-blue-500 stroke-blue-500",
  rose: "text-rose-500 stroke-rose-500",
  amber: "text-amber-500 stroke-amber-500",
  purple: "text-purple-500 stroke-purple-500",
};

export default function ReadinessGauge({ score, label, icon: Icon, color }: ReadinessGaugeProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900 border border-slate-800">
      <div className="relative flex items-center justify-center mb-4">
        <svg className="w-24 h-24 transform -rotate-90">
          <circle
            className="text-slate-800 stroke-current"
            strokeWidth="8"
            cx="48"
            cy="48"
            r="36"
            fill="transparent"
          ></circle>
          <circle
            className={`${colorMap[color]} transition-all duration-1000 ease-out`}
            strokeWidth="8"
            strokeLinecap="round"
            cx="48"
            cy="48"
            r="36"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          ></circle>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-white">{Math.round(score)}%</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-slate-300">
        <Icon className={`w-4 h-4 ${colorMap[color].split(" ")[0]}`} />
        <span className="text-sm font-medium">{label}</span>
      </div>
    </div>
  );
}
