"use client";

import React, { useState, useEffect } from "react";
import { FileText, Download, CheckCircle, RefreshCcw, LayoutTemplate, Plus, FileEdit } from "lucide-react";
import { getResumeData } from "@/app/actions/career.actions";

export default function ResumeStudioPage() {
  const [resume, setResume] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await getResumeData();
      setResume(data);
      setLoading(false);
    }
    load();
  }, []);

  const parsedContent = resume?.content ? JSON.parse(resume.content) : null;

  return (
    <div className="p-6 max-w-[1400px] mx-auto h-[calc(100vh-80px)] flex flex-col md:flex-row gap-6 animate-in fade-in zoom-in duration-500">
      
      {/* Left Panel: Editor/Controls */}
      <div className="w-full md:w-1/3 flex flex-col space-y-6 overflow-y-auto custom-scrollbar pr-2">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Resume Studio
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            AI-powered ATS-friendly builder.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500 transition-colors shadow-sm">
            <LayoutTemplate className="w-6 h-6 text-blue-500" />
            <span className="text-sm font-medium">Templates</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-green-400 dark:hover:border-green-500 transition-colors shadow-sm">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <span className="text-sm font-medium">ATS Check</span>
          </button>
        </div>

        {/* ATS Score Widget */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-indigo-900 dark:text-indigo-300">ATS Score</h3>
            <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
              {resume?.atsScore || 0}/100
            </span>
          </div>
          <div className="w-full bg-indigo-100 dark:bg-indigo-950 rounded-full h-2">
            <div className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full" style={{ width: `${resume?.atsScore || 0}%` }} />
          </div>
          <p className="text-xs text-indigo-700 dark:text-indigo-400 mt-3">
            Your resume passes ATS filters for standard Software Engineering roles.
          </p>
        </div>

        {/* Editor sections */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 dark:text-white">Content Sections</h3>
          {["Personal Info", "Experience", "Education", "Projects", "Skills"].map(section => (
            <div key={section} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md cursor-pointer transition-shadow">
               <span className="font-medium text-sm text-gray-700 dark:text-gray-200">{section}</span>
               <FileEdit className="w-4 h-4 text-gray-400" />
            </div>
          ))}
          <button className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 dark:text-gray-400 font-medium text-sm hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Add Section
          </button>
        </div>
      </div>

      {/* Right Panel: Live Preview */}
      <div className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-3xl p-4 md:p-8 flex flex-col items-center overflow-y-auto custom-scrollbar border border-gray-200 dark:border-gray-800">
        <div className="w-full flex justify-end gap-3 mb-6">
          <button className="p-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-colors" title="Regenerate with AI">
            <RefreshCcw className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm shadow-blue-500/20 font-medium transition-colors">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>

        {/* The Document Preview (A4 Aspect Ratio Mock) */}
        {loading ? (
          <div className="w-full max-w-[800px] aspect-[1/1.4] bg-white dark:bg-gray-800 rounded-lg shadow-xl animate-pulse" />
        ) : (
          <div className="w-full max-w-[800px] aspect-[1/1.4] bg-white text-gray-900 p-12 rounded-lg shadow-xl shrink-0 overflow-hidden text-left font-serif scale-90 md:scale-100 transform origin-top">
             <div className="text-center mb-8 border-b-2 border-gray-800 pb-6">
                <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{parsedContent?.personalInfo?.name}</h1>
                <div className="flex flex-wrap justify-center items-center gap-3 text-sm text-gray-600">
                   <span>{parsedContent?.personalInfo?.email}</span> • 
                   <span>{parsedContent?.personalInfo?.phone}</span> • 
                   <span className="text-blue-600">{parsedContent?.personalInfo?.linkedin}</span>
                </div>
             </div>

             <div className="space-y-6">
               <section>
                 <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 mb-3">Experience</h2>
                 {parsedContent?.experience?.map((exp: any, i: number) => (
                   <div key={i} className="mb-4">
                     <div className="flex justify-between items-baseline mb-1">
                       <h3 className="font-bold text-lg">{exp.role}</h3>
                       <span className="text-gray-600 italic text-sm">{exp.duration}</span>
                     </div>
                     <p className="font-medium text-gray-700 mb-2">{exp.company}</p>
                     <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                       <li>{exp.description}</li>
                     </ul>
                   </div>
                 ))}
               </section>

               <section>
                 <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 mb-3">Education</h2>
                 {parsedContent?.education?.map((edu: any, i: number) => (
                   <div key={i} className="mb-4">
                     <div className="flex justify-between items-baseline mb-1">
                       <h3 className="font-bold text-lg">{edu.institution}</h3>
                       <span className="text-gray-600 italic text-sm">{edu.year}</span>
                     </div>
                     <p className="text-gray-700">{edu.degree} — GPA: {edu.gpa}</p>
                   </div>
                 ))}
               </section>

               <section>
                 <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 mb-3">Skills</h2>
                 <p className="text-gray-700 leading-relaxed">
                   <span className="font-bold">Languages & Frameworks: </span>
                   {parsedContent?.skills?.join(", ")}
                 </p>
               </section>
             </div>
          </div>
        )}
      </div>

    </div>
  );
}
