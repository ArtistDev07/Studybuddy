import { getAcademicProgress, getSemesterSubjects } from "@/app/actions/academic.actions";
import { BookOpen, GraduationCap, Library, Target } from "lucide-react";
import Link from "next/link";

export default async function AcademicDashboard() {
  const [progressRes, subjectsRes] = await Promise.all([
    getAcademicProgress(),
    getSemesterSubjects()
  ]);

  const user = progressRes.success ? progressRes.data : null;
  const subjects = subjectsRes.success ? subjectsRes.data : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Academic Center</h1>
          <p className="text-slate-400 mt-1">Manage your semester progress and subjects.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Current CGPA</p>
              <h3 className="text-2xl font-bold text-white">{user?.currentCgpa?.toFixed(2) || "N/A"}</h3>
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Enrolled Subjects</p>
              <h3 className="text-2xl font-bold text-white">{subjects?.length || 0}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Semester</p>
              <h3 className="text-2xl font-bold text-white">{user?.semester || "N/A"}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 text-orange-400 rounded-lg">
              <Library className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Earned Credits</p>
              <h3 className="text-2xl font-bold text-white">
                {subjects?.reduce((acc: number, curr: any) => acc + (curr.credits || 0), 0) || 0}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Subjects Grid */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Semester Subjects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects?.map((subject: any) => (
            <Link href={`/dashboard/subjects/${subject.id}`} key={subject.id}>
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all group cursor-pointer h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-slate-800 rounded-lg text-slate-300 group-hover:text-blue-400 transition-colors">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                      {subject.code}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{subject.name}</h3>
                  <p className="text-sm text-slate-400 mb-4">{subject.credits} Credits</p>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Syllabus Completion</span>
                    <span className="text-white font-medium">0%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-0"></div>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {(!subjects || subjects.length === 0) && (
            <div className="col-span-full p-12 text-center border border-dashed border-slate-800 rounded-2xl">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-1">No Subjects Found</h3>
              <p className="text-slate-400">You haven't been assigned any subjects for this semester yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
