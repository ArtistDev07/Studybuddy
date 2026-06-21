"use client";

import React, { useState, useEffect } from "react";
import { Award, CheckCircle, ExternalLink, ShieldCheck, AlertCircle } from "lucide-react";
import { getExternalProfileMetrics } from "@/app/actions/integration.actions";

export default function CertificationsHubPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMetrics() {
      const data = await getExternalProfileMetrics("mock_user_id");
      setMetrics(data);
      setLoading(false);
    }
    fetchMetrics();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
            Certification Wallet
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your verified credentials from global platforms.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-emerald-500/20 flex items-center gap-2">
          <Award className="w-4 h-4" />
          Add Certificate
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="h-48 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics?.certifications?.map((cert: any) => (
            <div 
              key={cert.id}
              className="bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center p-2 border border-gray-100 dark:border-gray-600">
                  {/* Mock provider logos */}
                  <span className="font-bold text-gray-400 text-xs text-center">{cert.provider.split(" ")[0]}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </div>
              </div>

              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                {cert.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {cert.provider}
              </p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                </span>
                <a 
                  href={cert.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}

          {/* Pending / Learning state mock */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mb-3">
               <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-500" />
            </div>
            <h3 className="font-bold text-amber-900 dark:text-amber-300 mb-1">
              AWS Solutions Architect
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-400/80 mb-4">
              In Progress • 60% Completed
            </p>
            <button className="text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline">
              Resume Learning →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
