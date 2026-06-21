import { Calendar as CalendarIcon, Clock, MapPin, Search } from "lucide-react";

export default function CalendarDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Academic Calendar</h1>
          <p className="text-slate-400 mt-1">Track your classes, exams, and practicals.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search events..." 
              className="pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-white w-64"
            />
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors">
            Add Event
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Calendar View Placeholder */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-slate-900 border border-slate-800 min-h-[600px] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">October 2026</h2>
            <div className="flex bg-slate-800 rounded-lg p-1">
              <button className="px-3 py-1.5 text-sm font-medium bg-slate-700 text-white rounded-md shadow">Month</button>
              <button className="px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors">Week</button>
              <button className="px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors">Day</button>
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-800 rounded-xl">
            <div className="text-center">
              <CalendarIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 font-medium">Calendar Grid implementation goes here</p>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white px-1">Upcoming Events</h2>
          
          {[
            { title: "Database Systems Mid-Term", date: "Oct 15", time: "10:00 AM", type: "EXAM", color: "rose" },
            { title: "AI Practical Lab", date: "Oct 16", time: "02:00 PM", type: "PRACTICAL", color: "blue" },
            { title: "Assignment Deadline", date: "Oct 18", time: "11:59 PM", type: "DEADLINE", color: "orange" },
            { title: "Guest Lecture: Web3", date: "Oct 20", time: "04:00 PM", type: "OTHER", color: "purple" }
          ].map((event, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold uppercase tracking-wider text-${event.color}-400 bg-${event.color}-500/10 px-2 py-1 rounded-md`}>
                  {event.type}
                </span>
                <span className="text-xs font-medium text-slate-400">{event.date}</span>
              </div>
              <h3 className="font-bold text-white mb-3 leading-tight">{event.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Room 302</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
