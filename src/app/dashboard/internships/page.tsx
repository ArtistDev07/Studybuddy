"use client";

import React, { useState, useEffect } from "react";
import { Briefcase, Building2, CheckCircle2, Clock, XCircle, Search, Filter } from "lucide-react";
import { getSavedInternships } from "@/app/actions/opportunity.actions";

export default function InternshipsHubPage() {
  const [internships, setInternships] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInternships() {
      const data = await getSavedInternships();
      setInternships(data);
      setLoading(false);
    }
    fetchInternships();
  }, []);

  const columns = [
    { id: "SAVED", label: "Saved", icon: <Briefcase className="w-4 h-4" /> },
    { id: "APPLIED", label: "Applied", icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: "INTERVIEWING", label: "Interviewing", icon: <Clock className="w-4 h-4" /> },
    { id: "OFFERED", label: "Offered", icon: <AwardIcon className="w-4 h-4" /> },
    { id: "REJECTED", label: "Rejected", icon: <XCircle className="w-4 h-4" /> },
  ];

  function AwardIcon(props: any) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>;
  }

  return (
    <div className="p-6 max-w-[1400px] mx-auto h-[calc(100vh-80px)] flex flex-col animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 shrink-0">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Internship Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your applications and track your interview progress.
          </p>
        </div>
        <div className="flex items-center gap-3">
           <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-blue-500/20">
             + Add Application
           </button>
        </div>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="flex-1 overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max h-full">
            {columns.map((col) => {
              const columnItems = internships.filter(item => item.status === col.id);
              
              return (
                <div key={col.id} className="w-80 flex flex-col bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl border border-gray-100 dark:border-gray-800 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200 font-semibold">
                      {col.icon}
                      {col.label}
                    </div>
                    <span className="bg-white dark:bg-gray-800 text-xs font-medium px-2 py-1 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
                      {columnItems.length}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                    {columnItems.map((item) => (
                      <div 
                        key={item.id}
                        className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all cursor-pointer group"
                      >
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.opportunity?.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <Building2 className="w-3.5 h-3.5" />
                          {item.opportunity?.company?.name}
                        </div>
                        <div className="flex items-center justify-between text-xs">
                           <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md text-gray-600 dark:text-gray-300">
                             {item.opportunity?.workMode}
                           </span>
                           <span className="text-gray-400 dark:text-gray-500">
                             Updated 2d ago
                           </span>
                        </div>
                      </div>
                    ))}
                    {columnItems.length === 0 && (
                      <div className="h-24 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center text-sm text-gray-400">
                        No items
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
