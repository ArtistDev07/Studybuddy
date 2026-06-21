"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, ThumbsUp, Eye, Share2, Search, Filter, Plus } from "lucide-react";
import { getCommunityPosts } from "@/app/actions/community.actions";

export default function CommunityHubPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getCommunityPosts();
      setPosts(data);
      setLoading(false);
    }
    loadData();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg shadow-blue-500/20">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Student Community
          </h1>
          <p className="text-blue-100 max-w-xl">
            Discuss career paths, get help with bugs, and network with peers and alumni.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 rounded-xl text-sm font-bold transition-colors flex items-center gap-2 shrink-0">
          <Plus className="w-5 h-5" />
          New Discussion
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column - Main Feed */}
        <div className="flex-1 space-y-6">
          {/* Controls */}
          <div className="flex items-center gap-3">
             <div className="relative flex-1">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search discussions..." 
                 className="pl-9 pr-4 py-2.5 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
             </div>
             <select className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
               <option>Latest</option>
               <option>Top Voted</option>
               <option>Unanswered</option>
             </select>
          </div>

          {/* Posts Feed */}
          {loading ? (
            <div className="space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="h-32 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map(post => (
                <div key={post.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 hover:border-blue-300 dark:hover:border-blue-500/50 transition-colors group cursor-pointer">
                  <div className="flex gap-4">
                    {/* Upvote Column */}
                    <div className="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400">
                      <button className="hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 p-1 rounded">
                        <ThumbsUp className="w-5 h-5" />
                      </button>
                      <span className="font-semibold text-sm">{post.upvotes}</span>
                    </div>
                    
                    {/* Content Column */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs mb-2">
                        <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-0.5 rounded-md font-medium">
                          {post.category}
                        </span>
                        <span className="text-gray-400">
                          Posted by <span className="font-medium text-gray-600 dark:text-gray-300">{post.user.name}</span>
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
                        {post.content}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-medium">
                        <div className="flex items-center gap-1.5 hover:text-gray-700 dark:hover:text-gray-200">
                          <MessageSquare className="w-4 h-4" />
                          {post.commentsCount} Comments
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Eye className="w-4 h-4" />
                          {post.views} Views
                        </div>
                        <div className="flex items-center gap-1.5 hover:text-gray-700 dark:hover:text-gray-200 ml-auto">
                          <Share2 className="w-4 h-4" />
                          Share
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="w-full md:w-80 space-y-6 shrink-0">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {["GSoC", "System Design", "React", "Interviews", "SIH2026", "Machine Learning"].map(tag => (
                <span key={tag} className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-2xl p-5">
            <h3 className="font-bold text-indigo-900 dark:text-indigo-300 mb-2">Find a Mentor</h3>
            <p className="text-sm text-indigo-700 dark:text-indigo-400/80 mb-4">
              Connect with alumni and industry professionals for career guidance.
            </p>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-2 text-sm font-medium transition-colors">
              Browse Mentors
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
