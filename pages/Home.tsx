import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { Theme, UserProgress, CardStatus } from '../types';
import { getThemes, getUserProgress } from '../services/storageService';
import { getCoachReaction, CoachReaction } from '../services/coachService';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [themes, setThemes] = useState<Theme[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [coach, setCoach] = useState<CoachReaction | null>(null);
  
  // Interaction state for the coach animation
  const [isPoked, setIsPoked] = useState(false);

  useEffect(() => {
    setThemes(getThemes());
    const userP = getUserProgress();
    setProgress(userP);
    setCoach(getCoachReaction(userP));
  }, []);

  const handlePokeCoach = () => {
    setIsPoked(true);
    setTimeout(() => setIsPoked(false), 300); // Reset animation after 300ms
  };

  // Progress Bar Calculations
  const MAX_MINUTES = 30;
  const currentMinutes = progress?.dailyMinutes || 0;
  const progressPercent = Math.min(100, (currentMinutes / MAX_MINUTES) * 100);

  return (
    <div className="space-y-8 pb-12">
      
      {/* COMPACT DASHBOARD (Coach + Stats Merged) */}
      {coach && progress && (
        <div className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-6 shadow-lg shadow-slate-200/40 border border-white">
          
          {/* Top Row: Coach Interaction */}
          <div className="flex items-center gap-4 mb-6">
             <div 
               onClick={handlePokeCoach}
               className={`relative flex-shrink-0 cursor-pointer transition-transform duration-200 select-none ${isPoked ? 'scale-90 rotate-6' : 'hover:scale-105'}`}
             >
                <div className="text-5xl filter drop-shadow-sm grayscale-[0.05]">
                   {coach.base}
                </div>
                <div className={`absolute -bottom-1 -right-1 text-2xl transition-all duration-300 ${isPoked ? '-translate-y-1 scale-110' : ''}`}>
                   {coach.expression}
                </div>
             </div>

             <div className="flex-1">
                 <h4 className={`font-black text-[10px] uppercase tracking-wider mb-0.5 ${coach.mood === 'angry' ? 'text-rose-500' : 'text-indigo-500'}`}>
                    {coach.title}
                 </h4>
                 <p className="text-slate-600 font-bold text-sm leading-tight">
                    "{coach.message}"
                 </p>
             </div>
          </div>

          {/* Middle Row: Stats Overview */}
          <div className="flex items-end justify-between mb-3 px-1">
              <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Today's Focus</span>
                   <div className="flex items-baseline gap-1">
                       <span className="text-4xl font-black text-slate-800 leading-none">{currentMinutes}</span>
                       <span className="text-sm font-bold text-slate-400">/ {MAX_MINUTES}m</span>
                   </div>
              </div>

              <div className="flex gap-6 text-right pb-1">
                  <div className="flex flex-col items-end">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Learned</span>
                     <span className="text-base font-black text-slate-700">{progress.dailyProgress}</span>
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Streak</span>
                     <div className="flex items-center gap-1">
                        <span className="text-base font-black text-slate-700">{progress.streakDays}</span>
                        <Flame size={12} className="text-amber-500 fill-current" />
                     </div>
                  </div>
              </div>
          </div>

          {/* Bottom: Simple Progress Bar */}
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden w-full">
              <div 
                  className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progressPercent}%` }}
              ></div>
          </div>
        </div>
      )}

      {/* Decks Section */}
      <div>
        <div className="flex items-center justify-between px-2 mb-4">
             <h3 className="text-xl font-black text-slate-800">Your Decks</h3>
        </div>
        
        <div className="grid gap-3">
          {themes.map((theme) => {
            const masterCount = theme.cards.filter(c => c.status === CardStatus.Mastered).length;
            const totalCount = theme.cards.length;
            const percent = totalCount > 0 ? Math.round((masterCount / totalCount) * 100) : 0;

            return (
              <div 
                key={theme.id}
                onClick={() => navigate(`/theme/${theme.id}`)}
                className="group bg-white p-4 rounded-[1.2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl border border-slate-100">
                   {theme.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-base text-slate-800 truncate">
                        {theme.title}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                        {masterCount}/{totalCount}
                      </span>
                  </div>
                  
                  <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                       <div 
                         className={`h-full rounded-full bg-${theme.color}-500`} 
                         style={{ width: `${percent}%` }}
                       ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;