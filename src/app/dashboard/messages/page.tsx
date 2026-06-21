"use client";

import React, { useState, useEffect } from "react";
import { Search, Edit, Send, Paperclip, Smile, MoreVertical, Phone, Video } from "lucide-react";
import { getChats, getChatMessages } from "@/app/actions/chat.actions";

export default function MessagesPage() {
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const c = await getChats();
      setChats(c);
      if(c.length > 0) {
         const m = await getChatMessages(c[0].id);
         setMessages(m);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-[1400px] mx-auto h-[calc(100vh-80px)] flex bg-white dark:bg-gray-900 border-x border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
      
      {/* Sidebar: Chat List */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-800 flex flex-col shrink-0">
         <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
           <h2 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h2>
           <button className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300">
             <Edit className="w-4 h-4" />
           </button>
         </div>
         
         <div className="p-3">
           <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 border border-transparent focus-within:border-blue-500 focus-within:bg-white dark:focus-within:bg-gray-900 transition-colors">
             <Search className="w-4 h-4 text-gray-500 mr-2" />
             <input type="text" placeholder="Search chats..." className="bg-transparent border-none outline-none w-full text-sm text-gray-900 dark:text-white placeholder-gray-500" />
           </div>
         </div>

         <div className="flex-1 overflow-y-auto custom-scrollbar">
           {chats.map((chat, idx) => (
             <div key={chat.id} className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-100 dark:border-gray-800/50 ${idx === 0 ? "bg-blue-50 dark:bg-blue-900/10" : ""}`}>
               <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 shrink-0 flex items-center justify-center text-white font-bold shadow-sm">
                 {chat.avatar ? <img src={chat.avatar} alt="Avatar" className="w-full h-full rounded-full" /> : chat.name.charAt(0)}
               </div>
               <div className="flex-1 overflow-hidden">
                 <div className="flex justify-between items-baseline mb-1">
                   <h4 className="font-bold text-gray-900 dark:text-white truncate">{chat.name}</h4>
                   <span className="text-xs text-gray-500">{chat.time}</span>
                 </div>
                 <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
               </div>
               {chat.unread > 0 && (
                 <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-md">
                   {chat.unread}
                 </div>
               )}
             </div>
           ))}
         </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] dark:bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] dark:opacity-90">
         {/* Chat Header */}
         <div className="h-16 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm z-10 shadow-sm">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
               R
             </div>
             <div>
               <h3 className="font-bold text-gray-900 dark:text-white">React Study Group</h3>
               <p className="text-xs text-green-500 font-medium">3 online</p>
             </div>
           </div>
           <div className="flex items-center gap-4 text-gray-500">
             <Phone className="w-5 h-5 hover:text-blue-500 cursor-pointer transition-colors" />
             <Video className="w-5 h-5 hover:text-blue-500 cursor-pointer transition-colors" />
             <MoreVertical className="w-5 h-5 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors" />
           </div>
         </div>

         {/* Messages */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col">
            <div className="text-center my-4">
              <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs px-3 py-1 rounded-full font-medium shadow-sm">Today</span>
            </div>
            
            {messages.map(msg => (
              <div key={msg.id} className={`flex max-w-[70%] ${msg.isMe ? "ml-auto" : "mr-auto"}`}>
                 {!msg.isMe && (
                   <div className="w-8 h-8 rounded-full bg-gray-300 mr-3 shrink-0 flex items-center justify-center text-xs font-bold shadow-sm">
                     {msg.sender.charAt(0)}
                   </div>
                 )}
                 <div>
                   {!msg.isMe && <p className="text-xs text-gray-500 mb-1 ml-1">{msg.sender}</p>}
                   <div className={`p-3 rounded-2xl shadow-sm ${msg.isMe ? "bg-blue-600 text-white rounded-br-none" : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-bl-none"}`}>
                     {msg.content}
                   </div>
                   <p className={`text-[10px] text-gray-400 mt-1 ${msg.isMe ? "text-right mr-1" : "ml-1"}`}>
                     {msg.time} {msg.isMe && "✓✓"}
                   </p>
                 </div>
              </div>
            ))}
         </div>

         {/* Input Box */}
         <div className="p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-t border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 border border-transparent focus-within:border-blue-500 focus-within:bg-white dark:focus-within:bg-gray-900 transition-all shadow-inner">
               <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 transition-colors">
                 <Paperclip className="w-5 h-5" />
               </button>
               <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none outline-none px-2 text-gray-900 dark:text-white" />
               <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 transition-colors">
                 <Smile className="w-5 h-5" />
               </button>
               <button className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-full ml-2 transition-transform hover:scale-105 shadow-md shadow-blue-500/20">
                 <Send className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
