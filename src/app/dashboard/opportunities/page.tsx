"use client";

import React, { useState, useEffect } from "react";
import { Search, Filter, Briefcase, Code, Award, GraduationCap, MapPin, Building, Clock, ExternalLink, BookmarkPlus } from "lucide-react";
import { getOpportunities } from "@/app/actions/opportunity.actions";

export default function OpportunitiesHubPage() {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getOpportunities();
        setOpportunities(data);
      } catch (error) {
        console.error("Failed to load opportunities:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getIconForType = (type: string) => {
    switch (type) {
      case "INTERNSHIP": return <Briefcase className="w-5 h-5 text-blue-500" />;
      case "HACKATHON": return <Code className="w-5 h-5 text-purple-500" />;
      case "SCHOLARSHIP": return <GraduationCap className="w-5 h-5 text-green-500" />;
      case "COMPETITION": return <Award className="w-5 h-5 text-yellow-500" />;
      default: return <Briefcase className="w-5 h-5 text-gray-500" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "INTERNSHIP": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
      case "HACKATHON": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
      case "SCHOLARSHIP": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      case "COMPETITION": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Opportunity Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Discover internships, hackathons, and scholarships curated for you.
          </p>
        </div>
        
        {/* Search & Filter */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search opportunities..." 
              className="pl-9 pr-4 py-2 w-full md:w-64 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opt) => (
            <div 
              key={opt.id} 
              className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Type Badge */}
              <div className="flex justify-between items-start mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${getBadgeColor(opt.type)}`}>
                  {getIconForType(opt.type)}
                  {opt.type}
                </div>
                <button className="text-gray-400 hover:text-blue-500 transition-colors">
                  <BookmarkPlus className="w-5 h-5" />
                </button>
              </div>

              {/* Company & Title */}
              <div className="flex items-center gap-3 mb-3">
                {opt.company?.logoUrl ? (
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                    <img src={opt.company.logoUrl} alt={opt.company.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center shrink-0">
                    <Building className="w-5 h-5 text-gray-500" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {opt.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {opt.company?.name || "Multiple Providers"}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-6 mt-2 flex-grow">
                {opt.location && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{opt.location}</span>
                    {opt.workMode && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full ml-1">
                        {opt.workMode}
                      </span>
                    )}
                  </div>
                )}
                {opt.deadline && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>Apply by: {new Date(opt.deadline).toLocaleDateString()}</span>
                  </div>
                )}
                {opt.requiredSkills && opt.requiredSkills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {opt.requiredSkills.map((skill: string) => (
                      <span key={skill} className="text-xs bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 px-2 py-1 rounded-md border border-blue-100 dark:border-blue-800/30">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action */}
              <a 
                href={opt.url || "#"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 font-medium transition-colors"
              >
                View Details
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
