"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, BookOpen, Target, Sparkles } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    university: "",
    college: "",
    branch: "",
    semester: "1",
    careerGoal: "",
    learningStyle: "Visual",
  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = async () => {
    setIsLoading(true);
    // Here we would typically call an API or Server Action to update the profile
    // await updateProfile(formData);
    
    // Simulating API call
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-2xl bg-slate-900/50 backdrop-blur-2xl border border-slate-800/50 rounded-3xl p-8 md:p-12 shadow-2xl relative z-10">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`h-2 flex-1 mx-1 rounded-full transition-colors duration-500 ${
                  i <= step ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-slate-400 font-medium">Step {step} of 3</p>
        </div>

        {/* Step 1: Academics */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-4 shadow-lg shadow-indigo-500/10">
                <GraduationCap className="h-8 w-8 text-indigo-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Academic Profile</h2>
              <p className="text-slate-400">Tell us where you study so we can tailor your experience.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">University</label>
                <input
                  type="text"
                  value={formData.university}
                  onChange={(e) => setFormData({...formData, university: e.target.value})}
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  placeholder="e.g. Stanford University"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">College / Department</label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({...formData, college: e.target.value})}
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  placeholder="e.g. School of Engineering"
                />
              </div>
            </div>
            
            <button
              onClick={handleNext}
              disabled={!formData.university || !formData.college}
              className="w-full py-3.5 mt-8 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Course Details */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 mb-4 shadow-lg shadow-violet-500/10">
                <BookOpen className="h-8 w-8 text-violet-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Your Program</h2>
              <p className="text-slate-400">What are you currently studying?</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">Branch / Major</label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                  placeholder="e.g. Computer Science"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">Current Semester</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({...formData, semester: e.target.value})}
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                >
                  {[1,2,3,4,5,6,7,8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="w-1/3 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all duration-300"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={!formData.branch}
                className="w-2/3 py-3.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Goals */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-4 shadow-lg shadow-emerald-500/10">
                <Target className="h-8 w-8 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Goals & Preferences</h2>
              <p className="text-slate-400">Help the AI understand how you learn best.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">Primary Career Goal</label>
                <input
                  type="text"
                  value={formData.careerGoal}
                  onChange={(e) => setFormData({...formData, careerGoal: e.target.value})}
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
                  placeholder="e.g. Software Engineer at MAANG"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 ml-1">Learning Style</label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {['Visual', 'Auditory', 'Reading/Writing', 'Kinesthetic'].map(style => (
                    <button
                      key={style}
                      onClick={() => setFormData({...formData, learningStyle: style})}
                      className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                        formData.learningStyle === style 
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' 
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="w-1/3 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all duration-300"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading || !formData.careerGoal}
                className="w-2/3 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold transition-all duration-300 disabled:opacity-70 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Complete Setup
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
