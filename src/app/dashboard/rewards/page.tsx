"use client";

import React, { useState, useEffect } from "react";
import { Coins, Gift, ShoppingBag, History, Sparkles } from "lucide-react";
import { getGamificationStats } from "@/app/actions/gamification.actions";

export default function RewardsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const data = await getGamificationStats();
      setStats(data);
    }
    load();
  }, []);

  const storeItems = [
    { id: "r1", name: "Profile Theme: Cyberpunk", cost: 500, type: "Cosmetic" },
    { id: "r2", name: "1-on-1 Mentorship (30m)", cost: 2000, type: "Premium" },
    { id: "r3", name: "Exclusive Avatar Frame", cost: 300, type: "Cosmetic" }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Header / Wallet */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
         
         <div className="relative z-10 text-center md:text-left">
           <h1 className="text-4xl font-black mb-2 flex items-center justify-center md:justify-start gap-3">
             <Gift className="w-10 h-10" /> Reward Center
           </h1>
           <p className="text-amber-100 text-lg">Redeem your hard-earned coins for exclusive perks.</p>
         </div>

         <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center min-w-[200px]">
           <p className="text-amber-200 text-sm font-bold uppercase tracking-wider mb-1">Your Balance</p>
           <div className="flex items-center justify-center gap-2">
             <Coins className="w-8 h-8 text-yellow-300" />
             <span className="text-4xl font-black">{stats?.coins || 0}</span>
           </div>
         </div>
      </div>

      <div className="flex items-center justify-between">
         <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
           <ShoppingBag className="w-6 h-6 text-orange-500" /> Store
         </h2>
         <button className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
           <History className="w-4 h-4" /> History
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {storeItems.map((item) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
             <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-orange-200 dark:border-orange-800/50">
               <Sparkles className="w-10 h-10 text-orange-500" />
             </div>
             
             <span className="text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400 px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
               {item.type}
             </span>
             
             <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-6">{item.name}</h3>
             
             <button className="w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
               Redeem for <Coins className="w-4 h-4 text-yellow-500" /> {item.cost}
             </button>
          </div>
        ))}
      </div>
    </div>
  );
}
