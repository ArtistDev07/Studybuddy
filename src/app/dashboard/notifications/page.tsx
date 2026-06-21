import { Bell, Calendar as CalendarIcon, Target, Brain, Award, BookOpen } from "lucide-react";

export default function SmartNotificationsDashboard() {
  const notifications = [
    {
      id: "1",
      title: "Exam Readiness Alert",
      message: "Your predicted score for DBMS Mid-Term is dropping. Start the recommended AI Recovery Plan now.",
      type: "WARNING",
      icon: Target,
      color: "rose",
      time: "2 hours ago"
    },
    {
      id: "2",
      title: "New AI Recommendation",
      message: "Based on your interest in Web Development, we found a perfect hackathon happening next month.",
      type: "INFO",
      icon: Brain,
      color: "indigo",
      time: "5 hours ago"
    },
    {
      id: "3",
      title: "Daily Goal Met!",
      message: "You've successfully studied for 120 minutes today. Your streak is now 14 days!",
      type: "SUCCESS",
      icon: Award,
      color: "emerald",
      time: "Yesterday"
    },
    {
      id: "4",
      title: "Assignment Deadline",
      message: "Operating Systems Assignment 3 is due in 48 hours. You haven't started yet.",
      type: "URGENT",
      icon: CalendarIcon,
      color: "amber",
      time: "Yesterday"
    },
    {
      id: "5",
      title: "Notes Generated",
      message: "The AI has finished generating Flashcards for 'Normal Forms'.",
      type: "INFO",
      icon: BookOpen,
      color: "blue",
      time: "2 days ago"
    }
  ];

  const colorMap = {
    rose: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    indigo: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
    emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    amber: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    blue: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Bell className="w-8 h-8 text-blue-500" />
            <h1 className="text-3xl font-bold text-white">Smart Notifications</h1>
          </div>
          <p className="text-slate-400">Intelligent alerts curated by your AI Study Planner.</p>
        </div>
        <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => {
          const Icon = notif.icon;
          return (
            <div key={notif.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer flex gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border flex-shrink-0 ${colorMap[notif.color as keyof typeof colorMap]}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-white">{notif.title}</h3>
                  <span className="text-xs font-medium text-slate-500">{notif.time}</span>
                </div>
                <p className="text-sm text-slate-400">{notif.message}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
