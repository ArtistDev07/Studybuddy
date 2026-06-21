"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BookOpen, 
  LayoutDashboard, 
  GraduationCap, 
  LineChart, 
  Trophy, 
  Settings,
  Menu,
  X,
  Calendar,
  Timer,
  BrainCircuit,
  Target,
  Bell,
  Briefcase,
  Bot,
  Activity,
  Sparkles,
  Search,
  UserCircle,
  FileText,
  Code2,
  FolderGit2,
  Rocket,
  Users,
  BriefcaseBusiness,
  MessageSquare,
  Gift,
  HeartPulse
} from "lucide-react";
import { useState } from "react";

const categories = [
  {
    title: "Main",
    links: [
      { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { name: "Academic Center", href: "/dashboard/academic", icon: GraduationCap },
      { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
      { name: "Global Search", href: "/dashboard/search", icon: Search },
    ]
  },
  {
    title: "Intelligence Engine",
    links: [
      { name: "Student Profile", href: "/dashboard/intelligence/student", icon: BrainCircuit },
      { name: "Performance", href: "/dashboard/intelligence/performance", icon: Activity },
      { name: "Career Engine", href: "/dashboard/intelligence/career", icon: Briefcase },
      { name: "Recommendations", href: "/dashboard/intelligence/recommendations", icon: Sparkles },
    ]
  },
  {
    title: "Productivity",
    links: [
      { name: "Pomodoro & Habits", href: "/dashboard/productivity", icon: Timer },
      { name: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy },
      { name: "Analytics", href: "/dashboard/analytics", icon: LineChart },
    ]
  },
  {
    title: "AI Hub",
    links: [
      { name: "AI Tutor", href: "/dashboard/tutor", icon: Bot },
      { name: "Study Planner", href: "/dashboard/ai/planner", icon: Calendar },
      { name: "Quiz Generator", href: "/dashboard/ai/quiz", icon: Target },
      { name: "Notes Generator", href: "/dashboard/ai/notes", icon: BookOpen },
    ]
  },
  {
    title: "Opportunity Ecosystem",
    links: [
      { name: "Opportunity Hub", href: "/dashboard/opportunities", icon: Briefcase },
      { name: "Internships", href: "/dashboard/internships", icon: Briefcase },
      { name: "Hackathons", href: "/dashboard/hackathons", icon: Trophy },
      { name: "Certifications", href: "/dashboard/certifications", icon: GraduationCap },
      { name: "Open Source", href: "/dashboard/open-source", icon: Bot },
      { name: "Community", href: "/dashboard/community", icon: Search },
    ]
  },
  {
    title: "Community & Collaboration",
    links: [
      { name: "Global Feed", href: "/dashboard/feed", icon: Search },
      { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
      { name: "Teams Workspace", href: "/dashboard/teams", icon: Users },
      { name: "Events & Workshops", href: "/dashboard/events", icon: Calendar },
    ]
  },
  {
    title: "Gamification & Wellness",
    links: [
      { name: "Reward Center", href: "/dashboard/rewards", icon: Gift },
      { name: "Global Leaderboard", href: "/dashboard/gamification/leaderboard", icon: Trophy },
      { name: "Student Wellness", href: "/dashboard/wellness", icon: HeartPulse },
    ]
  },
  {
    title: "Career & Ecosystem",
    links: [
      { name: "Digital Identity", href: "/dashboard/career/identity", icon: UserCircle },
      { name: "Resume Studio", href: "/dashboard/career/resume", icon: FileText },
      { name: "Portfolio Builder", href: "/dashboard/career/portfolio", icon: BriefcaseBusiness },
      { name: "Placement Hub", href: "/dashboard/placement", icon: Target },
      { name: "Coding Center", href: "/dashboard/coding", icon: Code2 },
      { name: "Project Showcase", href: "/dashboard/projects", icon: FolderGit2 },
      { name: "Startup Hub", href: "/dashboard/startup", icon: Rocket },
      { name: "Mentor Network", href: "/dashboard/network", icon: Users },
      { name: "Career Analytics", href: "/dashboard/analytics/career", icon: LineChart },
    ]
  },
  {
    title: "Alerts",
    links: [
      { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
    ]
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed md:static inset-y-0 left-0 z-40
        w-64 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800/50
        flex flex-col transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            StudyBuddy
          </span>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-6 overflow-y-auto">
          {categories.map((category) => (
            <div key={category.title}>
              <h4 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                {category.title}
              </h4>
              <ul className="space-y-1">
                {category.links.map((link) => {
                  const isActive = pathname === link.href;
                  const Icon = link.icon;
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                          isActive
                            ? "bg-blue-500/10 text-blue-400 font-medium"
                            : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <Link
            href="/dashboard/settings"
            className="group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-all duration-200"
          >
            <Settings className="flex-shrink-0 mr-3 h-5 w-5 text-slate-500 group-hover:text-slate-300" />
            Settings
          </Link>
        </div>
      </div>
    </>
  );
}
