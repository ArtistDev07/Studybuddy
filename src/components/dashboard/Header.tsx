"use client";

import { useSession, signOut } from "next-auth/react";
import { Bell, Search, LogOut } from "lucide-react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="h-20 flex-shrink-0 flex items-center justify-between px-4 md:px-8 border-b border-slate-800/50 bg-slate-900/20 backdrop-blur-md z-20">
      <div className="flex items-center flex-1 ml-12 md:ml-0">
        <div className="relative w-full max-w-md hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-slate-800 rounded-xl leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-200 sm:text-sm"
            placeholder="Search courses, materials, or friends..."
          />
        </div>
      </div>

      <div className="ml-4 flex items-center space-x-4">
        <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl transition-all duration-200 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-slate-950" />
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-slate-800">
          <div className="flex flex-col text-right hidden sm:block">
            <span className="text-sm font-medium text-slate-200">
              {session?.user?.name || "Student"}
            </span>
            <span className="text-xs text-slate-500">
              {session?.user?.email || "No email"}
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
            <div className="h-full w-full rounded-[10px] bg-slate-950 flex items-center justify-center overflow-hidden">
              {session?.user?.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={session.user.image} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-sm font-bold text-slate-300">
                  {session?.user?.name?.[0]?.toUpperCase() || "S"}
                </span>
              )}
            </div>
          </div>
          <button 
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800/50 rounded-xl transition-all duration-200 ml-2"
            title="Sign out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
