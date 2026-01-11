
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Eye, 
  EyeOff,
  Briefcase,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Edit3
} from 'lucide-react';
import { UserProfile, Internship } from '../types';

const internships: Internship[] = [
  { id: '1', company: 'Google', role: 'UX Intern', appliedDate: '2023-10-12', status: 'interview' },
  { id: '2', company: 'Adobe', role: 'Frontend Developer', appliedDate: '2023-11-01', status: 'task' },
  { id: '3', company: 'Netflix', role: 'Fullstack Intern', appliedDate: '2023-11-15', status: 'applied' }
];

export const ProfileView: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const inputClasses = "w-full px-5 py-3.5 rounded-2xl border border-white/60 bg-white/40 backdrop-blur-md focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all text-gray-800 placeholder-gray-400 font-medium shadow-sm hover:bg-white/60";

  return (
    <div className="space-y-12 pb-20">
      {/* 1. Profile Header */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-6 md:p-10 border border-white shadow-xl flex flex-col md:flex-row items-center gap-8"
      >
        <div className="relative group">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-tr from-orange-500 to-amber-300 p-1">
            <img src={user.avatar} alt={user.name} className="w-full h-full rounded-[1.8rem] md:rounded-[2.2rem] object-cover border-4 border-white" />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 rounded-[2.3rem] md:rounded-[2.8rem] border-2 border-dashed border-orange-500/30 -z-10"
          />
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-2 w-full">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">{user.name}</h2>
            <span className="px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-[10px] md:text-xs font-black uppercase tracking-widest ring-1 ring-orange-200">
              {user.role}
            </span>
          </div>
          <p className="text-gray-500 font-medium text-sm md:text-base">B.Tech Student • Computer Science Engineering</p>
          
          <div className="pt-4 max-w-sm mx-auto md:mx-0">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs md:text-sm font-bold text-gray-400">Profile Completion</span>
              <span className="text-xs md:text-sm font-black text-orange-600">85%</span>
            </div>
            <div className="h-2.5 md:h-3 w-full bg-gray-100 rounded-full overflow-hidden p-0.5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
              />
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all ${isEditing ? 'bg-orange-600 text-white shadow-orange-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'} shadow-lg`}
        >
          <Edit3 size={18} />
          <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
        </button>
      </motion.section>

      {/* 2. Stepper Form Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${step === 1 ? 'bg-orange-500 text-white' : 'bg-white text-orange-500 border border-orange-100'} shadow-lg transition-colors`}>
            <User size={24} />
          </div>
          <div className="h-px w-4 md:w-8 bg-gray-200" />
          <div className={`p-3 rounded-2xl ${step === 2 ? 'bg-orange-500 text-white' : 'bg-white text-orange-500 border border-orange-100'} shadow-lg transition-colors`}>
            <GraduationCap size={24} />
          </div>
          <h3 className="text-xl md:text-2xl font-black text-gray-900 ml-2">
            {step === 1 ? 'Personal Information' : 'Academic Information'}
          </h3>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-10 border border-white shadow-xl">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" defaultValue={user.name} className={inputClasses} placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" defaultValue="parth.p@vibe.edu" disabled className={inputClasses + " opacity-60 cursor-not-allowed"} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Mobile Number</label>
                  <input type="tel" defaultValue="+91 98765 43210" className={inputClasses} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Date of Birth</label>
                  <input type="date" defaultValue="2002-05-15" className={inputClasses} />
                </div>
                <div className="md:col-span-2 flex justify-end pt-4">
                  <button onClick={() => setStep(2)} className="w-full md:w-auto flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-gray-800 transition-all group">
                    Next Step <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">College Name</label>
                  <input type="text" placeholder="Enter college name" className={inputClasses} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Degree</label>
                  <select className={inputClasses}>
                    <option>B.Tech</option>
                    <option>BCA</option>
                    <option>B.Sc</option>
                    <option>MCA</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Branch / Specialization</label>
                  <input type="text" placeholder="e.g. Computer Science" className={inputClasses} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Current Year</label>
                  <select className={inputClasses}>
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col md:flex-row justify-between gap-4 pt-4">
                  <button onClick={() => setStep(1)} className="flex items-center justify-center gap-2 text-gray-500 font-bold px-4 py-2 hover:text-gray-900 transition-colors">
                    <ChevronLeft size={18} /> Back
                  </button>
                  <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-orange-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-orange-200 hover:bg-orange-700 transition-all">
                    Complete Profile <CheckCircle2 size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Change Password Section */}
      <section className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-10 border border-white shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-1 space-y-4">
          <div className="w-16 h-16 rounded-[1.5rem] bg-rose-50 text-rose-500 flex items-center justify-center shadow-lg shadow-rose-100">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-2xl font-black text-gray-900">Security Center</h3>
          <p className="text-gray-500 font-medium leading-relaxed text-sm md:text-base">
            Protect your account by using a strong password. We recommend a mix of symbols, numbers, and capital letters.
          </p>
          <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
            <p className="text-xs text-orange-700 font-bold leading-relaxed">
              Last password change was 3 months ago. Security experts recommend changing it every 6 months.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Current Password" 
              className={inputClasses + " pr-12"} 
            />
            <button 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-orange-500 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="password" placeholder="New Password" className={inputClasses} />
            <input type="password" placeholder="Confirm Password" className={inputClasses} />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 px-1">
              <span>Password Strength</span>
              <span className="text-orange-600">Strong</span>
            </div>
            <div className="flex gap-1.5 h-1.5">
              <div className="flex-1 rounded-full bg-orange-500" />
              <div className="flex-1 rounded-full bg-orange-500" />
              <div className="flex-1 rounded-full bg-orange-500" />
              <div className="flex-1 rounded-full bg-orange-200" />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
          >
            Update Password <Lock size={18} />
          </motion.button>
        </div>
      </section>

      {/* 4. Internship Tracker */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-lg shadow-amber-200">
              <Briefcase size={24} />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-gray-900">Internship Tracker</h3>
          </div>
          <button className="text-sm font-bold text-orange-600 hover:underline">View All History</button>
        </div>

        <div className="grid gap-6">
          {internships.map((intern, i) => (
            <motion.div 
              key={intern.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-8 border border-white shadow-xl hover:shadow-2xl hover:shadow-orange-100/50 transition-all group overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                {/* Left side: Company details */}
                <div className="flex items-center gap-5 min-w-fit md:min-w-[200px]">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-xl text-gray-300 shrink-0">
                    {intern.company[0]}
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-black text-gray-900">{intern.company}</h4>
                    <p className="text-orange-600 font-bold text-xs md:text-sm">{intern.role}</p>
                    <div className="flex items-center gap-1.5 text-gray-400 text-[10px] md:text-xs font-bold mt-1 uppercase tracking-wider">
                      <Calendar size={12} /> {intern.appliedDate}
                    </div>
                  </div>
                </div>

                {/* Center: Steps Tracker (Responsive) */}
                <div className="flex-1 w-full">
                  {/* Desktop Horizontal View */}
                  <div className="hidden sm:flex items-center justify-between w-full overflow-x-auto py-2 no-scrollbar">
                    <TrackerStep label="Applied" active={true} complete={true} orientation="horizontal" />
                    <TrackerLine active={true} orientation="horizontal" />
                    <TrackerStep label="Task Assigned" active={intern.status !== 'applied'} complete={['submitted', 'interview', 'offer'].includes(intern.status)} orientation="horizontal" />
                    <TrackerLine active={['submitted', 'interview', 'offer'].includes(intern.status)} orientation="horizontal" />
                    <TrackerStep label="Submitted" active={['submitted', 'interview', 'offer'].includes(intern.status)} complete={['interview', 'offer'].includes(intern.status)} orientation="horizontal" />
                    <TrackerLine active={['interview', 'offer'].includes(intern.status)} orientation="horizontal" />
                    <TrackerStep label="Interview" active={['interview', 'offer'].includes(intern.status)} complete={intern.status === 'offer'} orientation="horizontal" />
                    <TrackerLine active={intern.status === 'offer'} orientation="horizontal" />
                    <TrackerStep label="Result" active={intern.status === 'offer'} complete={intern.status === 'offer'} pulse={intern.status === 'offer'} orientation="horizontal" />
                  </div>

                  {/* Mobile Vertical View */}
                  <div className="flex sm:hidden flex-col gap-0 pl-7 relative">
                    <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-gray-100 -z-0" />
                    <TrackerStep label="Applied" active={true} complete={true} orientation="vertical" />
                    <TrackerStep label="Task Assigned" active={intern.status !== 'applied'} complete={['submitted', 'interview', 'offer'].includes(intern.status)} orientation="vertical" />
                    <TrackerStep label="Submitted" active={['submitted', 'interview', 'offer'].includes(intern.status)} complete={['interview', 'offer'].includes(intern.status)} orientation="vertical" />
                    <TrackerStep label="Interview" active={['interview', 'offer'].includes(intern.status)} complete={intern.status === 'offer'} orientation="vertical" />
                    <TrackerStep label="Result" active={intern.status === 'offer'} complete={intern.status === 'offer'} pulse={intern.status === 'offer'} orientation="vertical" />
                  </div>
                </div>

                {/* Right side: Action Button */}
                <button className="w-full lg:w-auto p-4 rounded-2xl bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2">
                  <span className="lg:hidden font-bold">Details</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const TrackerStep = ({ 
  label, 
  active, 
  complete, 
  pulse, 
  orientation = "horizontal" 
}: { 
  label: string, 
  active: boolean, 
  complete: boolean, 
  pulse?: boolean, 
  orientation?: 'horizontal' | 'vertical' 
}) => {
  if (orientation === 'horizontal') {
    return (
      <div className="flex flex-col items-center gap-2 px-1 text-center shrink-0">
        <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all duration-500 ${complete ? 'bg-orange-500 text-white' : active ? 'bg-orange-100 text-orange-600 ring-4 ring-orange-50' : 'bg-gray-50 text-gray-300'} ${pulse ? 'animate-bounce' : ''}`}>
          {complete ? <CheckCircle2 size={16} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
        </div>
        <span className={`text-[8px] md:text-[10px] font-black uppercase tracking-widest ${active ? 'text-gray-900' : 'text-gray-300'}`}>{label}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 py-2 relative z-10">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 shrink-0 ${complete ? 'bg-orange-500 text-white shadow-lg shadow-orange-100' : active ? 'bg-orange-100 text-orange-600 ring-4 ring-orange-50' : 'bg-white border-2 border-gray-100 text-gray-300'} ${pulse ? 'animate-pulse' : ''}`}>
        {complete ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 rounded-full bg-current" />}
      </div>
      <span className={`text-xs font-black uppercase tracking-widest ${active ? 'text-gray-900' : 'text-gray-300'}`}>{label}</span>
    </div>
  );
};

const TrackerLine = ({ active, orientation = "horizontal" }: { active: boolean, orientation?: 'horizontal' | 'vertical' }) => (
  <div className={`flex-1 rounded-full overflow-hidden ${orientation === 'horizontal' ? 'h-1 bg-gray-50 mx-1' : 'w-1 bg-gray-50 my-1'}`}>
    <motion.div 
      initial={{ width: 0, height: 0 }}
      animate={orientation === 'horizontal' ? { width: active ? '100%' : '0%' } : { height: active ? '100%' : '0%' }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className={`bg-orange-500 ${orientation === 'horizontal' ? 'h-full' : 'w-full'}`}
    />
  </div>
);
