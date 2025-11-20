import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Target, Brain, Zap, Lock, User } from 'lucide-react';
import { getUserProgress } from '../services/storageService';
import { UserProgress } from '../types';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProgress | null>(null);

  useEffect(() => {
    setUser(getUserProgress());
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-slate-50 relative">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-600 to-violet-700 rounded-b-[3rem] z-0"></div>

      {/* Header */}
      <div className="relative z-10 px-6 pt-8 flex items-center gap-4 text-white mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">Profile</h1>
      </div>

      {/* User Card */}
      <div className="relative z-10 px-6 mb-8">
        <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-xl shadow-indigo-900/20 text-center border border-white/50">
           <div className="w-24 h-24 mx-auto rounded-full p-1 bg-gradient-to-tr from-indigo-400 to-purple-500 mb-4">
             <div className="w-full h-full rounded-full bg-white overflow-hidden">
               <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full" />
             </div>
           </div>
           <h2 className="text-2xl font-black text-slate-800">{user.username}</h2>
           <p className="text-slate-400 font-medium">German Explorer • Level 5</p>
        </div>
      </div>

      {/* Account Info */}
      <div className="px-6 mb-8 space-y-4 relative z-10">
        <h3 className="font-black text-slate-800 text-lg px-1">Account Info</h3>
        
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <User size={20} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Username</p>
            <p className="font-bold text-slate-800">{user.username}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Lock size={20} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Password</p>
            <p className="font-bold text-slate-800">••••••••••••</p>
          </div>
          <button className="text-sm font-bold text-indigo-500">Edit</button>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="px-6 pb-10 relative z-10">
        <h3 className="font-black text-slate-800 text-lg px-1 mb-4">Learning Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          
          <div className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-3">
               <Trophy size={20} className="fill-amber-600" />
            </div>
            <p className="text-3xl font-black text-slate-800">{user.streakDays}</p>
            <p className="text-xs font-bold text-slate-400">Day Streak</p>
          </div>

          <div className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3">
               <Brain size={20} />
            </div>
            <p className="text-3xl font-black text-slate-800">{user.totalCardsLearned}</p>
            <p className="text-xs font-bold text-slate-400">Words Learned</p>
          </div>

          <div className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3">
               <Target size={20} />
            </div>
            <p className="text-3xl font-black text-slate-800">{Math.round((user.dailyProgress / user.dailyGoal) * 100)}%</p>
            <p className="text-xs font-bold text-slate-400">Daily Goal</p>
          </div>

          <div className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-3">
               <Zap size={20} />
            </div>
            <p className="text-3xl font-black text-slate-800">{user.accuracy}%</p>
            <p className="text-xs font-bold text-slate-400">Accuracy</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Profile;