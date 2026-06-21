import { Trophy, Medal, Crown, Star } from "lucide-react";

export default function LeaderboardDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Global Leaderboard
          </h1>
          <p className="text-slate-400 mt-1">Compete with your peers and earn XP.</p>
        </div>
        <div className="px-6 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="text-slate-300 font-medium">Your Rank:</span>
          <span className="text-xl font-bold text-white">#142</span>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-4 py-12">
        {/* Rank 2 */}
        <div className="flex flex-col items-center order-2 md:order-1 w-full md:w-1/3">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-400 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-400 text-slate-900 rounded-full flex items-center justify-center font-bold border-4 border-slate-900">
              2
            </div>
          </div>
          <h3 className="text-lg font-bold text-white">Alex M.</h3>
          <p className="text-slate-400 text-sm mb-4">12,450 XP</p>
          <div className="w-full h-32 bg-slate-800 rounded-t-2xl border-t-4 border-slate-400 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
          </div>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center order-1 md:order-2 w-full md:w-1/3 z-10">
          <Crown className="w-8 h-8 text-yellow-500 mb-2 animate-bounce" />
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-yellow-500 overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.3)]">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Avatar" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-500 text-yellow-950 rounded-full flex items-center justify-center font-bold border-4 border-slate-900">
              1
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">Sarah J.</h3>
          <p className="text-yellow-500 font-bold mb-4">15,200 XP</p>
          <div className="w-full h-40 bg-slate-800 rounded-t-2xl border-t-4 border-yellow-500 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
          </div>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center order-3 md:order-3 w-full md:w-1/3">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-slate-800 border-4 border-amber-600 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" alt="Avatar" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-amber-600 text-amber-950 rounded-full flex items-center justify-center font-bold border-4 border-slate-900">
              3
            </div>
          </div>
          <h3 className="text-lg font-bold text-white">David K.</h3>
          <p className="text-slate-400 text-sm mb-4">11,900 XP</p>
          <div className="w-full h-24 bg-slate-800 rounded-t-2xl border-t-4 border-amber-600 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <h3 className="font-bold text-white">Top 100 Students</h3>
        </div>
        <div className="divide-y divide-slate-800">
          {[4, 5, 6, 7, 8].map((rank) => (
            <div key={rank} className="flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-8 text-center font-bold text-slate-500">#{rank}</div>
                <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${rank}`} alt="Avatar" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Student User {rank}</h4>
                  <p className="text-xs text-slate-400">Computer Science • Year 2</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-blue-400">{10000 - rank * 150} XP</div>
                <div className="text-xs text-slate-500">20 hours studied</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
