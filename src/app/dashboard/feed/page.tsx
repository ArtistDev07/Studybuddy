"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Heart, Share2, MoreHorizontal, Image as ImageIcon, Link as LinkIcon, Smile, Send } from "lucide-react";
import { getCommunityPosts } from "@/app/actions/community.actions";

export default function CommunityFeedPage() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getCommunityPosts();
      setPosts(data);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="mb-4">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          Community Feed
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Connect, share, and learn with peers across the globe.
        </p>
      </div>

      {/* Create Post */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-sm">
         <div className="flex gap-4">
           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shrink-0">
             Y
           </div>
           <div className="flex-1">
             <textarea 
               placeholder="Share an update, ask a question, or post a resource..." 
               className="w-full bg-transparent border-none outline-none resize-none text-gray-900 dark:text-white placeholder-gray-500 text-lg min-h-[60px]"
             />
             <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700 mt-2">
               <div className="flex gap-2 text-gray-500">
                 <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                   <ImageIcon className="w-5 h-5" />
                 </button>
                 <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                   <LinkIcon className="w-5 h-5" />
                 </button>
                 <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                   <Smile className="w-5 h-5" />
                 </button>
               </div>
               <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold transition-colors flex items-center gap-2">
                 <Send className="w-4 h-4" /> Post
               </button>
             </div>
           </div>
         </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
             <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-3">
                 <img src={post.user.image} alt={post.user.name} className="w-10 h-10 rounded-full bg-gray-200" />
                 <div>
                   <h3 className="font-bold text-gray-900 dark:text-white">{post.user.name}</h3>
                   <p className="text-xs text-gray-500">2 hours ago • {post.category}</p>
                 </div>
               </div>
               <button className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                 <MoreHorizontal className="w-5 h-5" />
               </button>
             </div>
             
             <h4 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{post.title}</h4>
             <p className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap leading-relaxed">
               {post.content}
             </p>

             <div className="flex items-center gap-6 pt-4 border-t border-gray-100 dark:border-gray-700 text-gray-500 font-medium">
                <button className="flex items-center gap-2 hover:text-red-500 transition-colors group">
                  <div className="p-1.5 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-500/10 transition-colors">
                    <Heart className="w-5 h-5" />
                  </div>
                  {post.upvotes}
                </button>
                <button className="flex items-center gap-2 hover:text-blue-500 transition-colors group">
                  <div className="p-1.5 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-500/10 transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  {post.commentsCount}
                </button>
                <button className="flex items-center gap-2 hover:text-green-500 transition-colors group ml-auto">
                  <div className="p-1.5 rounded-full group-hover:bg-green-50 dark:group-hover:bg-green-500/10 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </div>
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
