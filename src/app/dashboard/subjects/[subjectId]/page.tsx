import { getSubjectDetails } from "@/app/actions/academic.actions";
import { Book, FileText, CheckCircle, Lock, PlayCircle, Download, Target } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function SubjectDetailsPage({ params }: { params: { subjectId: string } }) {
  const subjectRes = await getSubjectDetails(params.subjectId);
  if (!subjectRes.success || !subjectRes.data) {
    // For demo purposes, we'll provide dummy data if DB fetch fails
    // In production, you would call `notFound()`
  }

  const subject = subjectRes.data || {
    name: "Database Management Systems",
    code: "CS302",
    credits: 4,
    syllabus: [
      { id: "1", unitNumber: 1, title: "Introduction to DBMS", isCompleted: true },
      { id: "2", unitNumber: 2, title: "Relational Data Model", isCompleted: true },
      { id: "3", unitNumber: 3, title: "SQL & Normalization", isCompleted: false },
      { id: "4", unitNumber: 4, title: "Transaction Processing", isCompleted: false },
      { id: "5", unitNumber: 5, title: "Concurrency Control", isCompleted: false },
    ],
    materials: [
      { id: "m1", title: "DBMS Complete Notes", type: "NOTE", url: "#" },
      { id: "m2", title: "Previous Year Paper 2025", type: "PYQ", url: "#" },
      { id: "m3", title: "Lab Manual", type: "LAB_MANUAL", url: "#" },
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            {subject.code}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 bg-slate-800 px-3 py-1 rounded-full">
            {subject.credits} Credits
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">{subject.name}</h1>
        <div className="w-full max-w-md">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-blue-200 font-medium">Syllabus Progress</span>
            <span className="text-white font-bold">40%</span>
          </div>
          <div className="h-2 w-full bg-slate-900/50 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full w-[40%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Syllabus Section */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-white px-1">Syllabus & Units</h2>
          <div className="space-y-4">
            {subject.syllabus.map((unit: any) => (
              <Link key={unit.id} href={`/dashboard/subjects/${params.subjectId}/unit/${unit.id}`}>
                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all group flex items-center justify-between mb-4">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                      unit.isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors'
                    }`}>
                      U{unit.unitNumber}
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold mb-1 ${unit.isCompleted ? 'text-slate-300' : 'text-white group-hover:text-blue-400 transition-colors'}`}>
                        {unit.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span>4 Topics</span>
                        <span>•</span>
                        <span>~2.5 hrs</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    {unit.isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <PlayCircle className="w-5 h-5 ml-0.5" />
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Study Materials Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h2 className="text-xl font-bold text-white mb-6">Study Materials</h2>
            <div className="space-y-4">
              {subject.materials.map((mat: any) => (
                <div key={mat.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-800 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{mat.title}</h4>
                      <p className="text-xs text-slate-500">{mat.type}</p>
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 text-sm font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors">
              View All Materials
            </button>
          </div>
          
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/20">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-pink-400" />
              Generate Quiz
            </h3>
            <p className="text-sm text-purple-200 mb-4">Test your knowledge on this subject using our AI quiz generator.</p>
            <Link href="/dashboard/ai/quiz">
              <button className="w-full py-3 bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-xl transition-colors">
                Start Mock Test
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
