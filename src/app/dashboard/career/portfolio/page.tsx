"use client";

import React, { useState, useEffect } from "react";
import { Globe, Palette, User, Code, Share2, Save, ExternalLink } from "lucide-react";
import { getPortfolioData } from "@/app/actions/career.actions";

export default function PortfolioBuilderPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const p = await getPortfolioData();
      setData(p);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400">
            Portfolio Builder
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Design your public developer brand.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
            <ExternalLink className="w-4 h-4" /> Preview
          </button>
          <button className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-pink-500/20 flex items-center gap-2">
            <Save className="w-4 h-4" /> Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Editor Sidebar */}
        <div className="space-y-6">
           <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
             <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
               <Globe className="w-5 h-5 text-pink-500" /> Public URL
             </h3>
             <div className="flex items-center gap-2">
               <span className="text-gray-500 dark:text-gray-400 text-sm">https://</span>
               <input type="text" defaultValue={data?.customUrl || ""} className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500" />
             </div>
             <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Public Visibility</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={data?.isPublic} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 dark:peer-focus:ring-pink-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-pink-600"></div>
                </label>
             </div>
           </div>

           <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
             <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
               <Palette className="w-5 h-5 text-purple-500" /> Theme Selection
             </h3>
             <div className="grid grid-cols-2 gap-3">
                <div className="h-20 rounded-xl bg-gray-900 border-2 border-pink-500 cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-pink-500" />
                  <span className="absolute bottom-2 right-2 text-xs text-white font-bold">Dark Minimal</span>
                </div>
                <div className="h-20 rounded-xl bg-white border border-gray-200 cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-blue-500" />
                  <span className="absolute bottom-2 right-2 text-xs text-gray-900 font-bold">Light Clean</span>
                </div>
             </div>
           </div>

           <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4">
             <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg cursor-pointer">
               <div className="flex items-center gap-3">
                 <User className="w-5 h-5 text-gray-400" />
                 <span className="font-medium text-sm">About Me</span>
               </div>
               <span className="text-xs text-green-500 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">Done</span>
             </div>
             <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg cursor-pointer mt-1">
               <div className="flex items-center gap-3">
                 <Code className="w-5 h-5 text-gray-400" />
                 <span className="font-medium text-sm">Featured Projects</span>
               </div>
               <span className="text-xs text-amber-500 bg-amber-50 dark:bg-amber-900/30 px-2 py-1 rounded">2 selected</span>
             </div>
           </div>
        </div>

        {/* Live Preview Area */}
        <div className="lg:col-span-2 bg-gray-900 rounded-3xl p-2 border-[6px] border-gray-800 shadow-2xl overflow-hidden relative min-h-[600px] flex flex-col">
           {/* Fake Browser Header */}
           <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-t-2xl border-b border-gray-700">
             <div className="flex gap-1.5">
               <div className="w-3 h-3 rounded-full bg-red-500"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
               <div className="w-3 h-3 rounded-full bg-green-500"></div>
             </div>
             <div className="mx-auto bg-gray-900 text-gray-400 text-xs px-4 py-1.5 rounded-md flex items-center gap-2">
               <Share2 className="w-3 h-3" />
               {data?.customUrl || "your-portfolio.app"}
             </div>
           </div>

           {/* Preview Body (Dark Theme Mock) */}
           <div className="flex-1 bg-black text-white p-8 overflow-y-auto custom-scrollbar rounded-b-xl">
              <div className="max-w-2xl mx-auto pt-12 text-center">
                 <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 mx-auto mb-6 flex items-center justify-center text-3xl font-bold">
                   Y
                 </div>
                 <h2 className="text-4xl font-black mb-4">Hi, I'm Yogesh.</h2>
                 <p className="text-xl text-gray-400 mb-8 max-w-lg mx-auto">
                   {data?.bio || "A passionate engineer building the future."}
                 </p>
                 <div className="flex justify-center gap-4">
                   <button className="px-6 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                     View Projects
                   </button>
                   <button className="px-6 py-3 bg-gray-900 border border-gray-800 text-white font-bold rounded-full hover:bg-gray-800 transition-colors">
                     Contact Me
                   </button>
                 </div>
              </div>

              {/* Mock Project Grid */}
              <div className="max-w-3xl mx-auto mt-24">
                <h3 className="text-xl font-bold mb-6 border-b border-gray-800 pb-2">Featured Work</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="h-40 bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-pink-500/50 transition-colors">
                     <div className="w-8 h-8 rounded bg-blue-500/20 mb-4" />
                     <h4 className="font-bold mb-2">E-Commerce App</h4>
                     <p className="text-sm text-gray-500">Next.js & Stripe</p>
                  </div>
                  <div className="h-40 bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-pink-500/50 transition-colors">
                     <div className="w-8 h-8 rounded bg-purple-500/20 mb-4" />
                     <h4 className="font-bold mb-2">AI Chatbot</h4>
                     <p className="text-sm text-gray-500">Python & OpenAI</p>
                  </div>
                </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
