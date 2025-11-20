import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Volume2, VolumeX, RotateCcw, Check, BookOpen } from 'lucide-react';
import { Theme, CardStatus } from '../types';
import { getThemes, saveThemes } from '../services/storageService';

const StudyMode: React.FC = () => {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<Theme | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cards, setCards] = useState<Theme['cards']>([]);
  const [finished, setFinished] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Audio ref to handle cancellation
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    const allThemes = getThemes();
    const found = allThemes.find(t => t.id === themeId);
    if (found) {
      setTheme(found);
      // Sort: New -> Learning -> Mastered
      const sorted = [...found.cards].sort((a, b) => {
        const score = (status: CardStatus) => {
          if (status === CardStatus.New) return 0;
          if (status === CardStatus.Learning) return 1;
          return 2;
        };
        return score(a.status) - score(b.status);
      });
      setCards(sorted);
    }
  }, [themeId]);

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && cards.length > 0 && !finished && !isFlipped) {
      // Small delay to ensure transition is smooth
      const timer = setTimeout(() => {
        speak(cards[currentIndex].front);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, autoPlay, cards, finished, isFlipped]);

  const speak = (text: string) => {
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;
    synthRef.current.speak(utterance);
  };

  const handleCardUpdate = (status: CardStatus) => {
    if (!theme) return;
    
    // Update card status
    const currentCard = cards[currentIndex];
    const updatedCard = { ...currentCard, status };
    
    const updatedCardsAll = theme.cards.map(c => c.id === currentCard.id ? updatedCard : c);
    const updatedTheme = { ...theme, cards: updatedCardsAll };
    
    saveThemes(getThemes().map(t => t.id === theme.id ? updatedTheme : t));
    setTheme(updatedTheme);

    // Move to next
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
    } else {
      setFinished(true);
    }
  };

  if (!theme || cards.length === 0) return <div className="p-10 text-center text-slate-400">Loading...</div>;

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50 p-6">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-6 animate-bounce">
          <Check size={48} strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Session Complete!</h2>
        <p className="text-slate-500 font-medium mb-8 text-center">You've reviewed all cards in this deck.</p>
        <button 
          onClick={() => navigate(-1)}
          className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-slate-900/20 active:scale-95 transition-all"
        >
          Back to Deck
        </button>
      </div>
    );
  }

  const activeCard = cards[currentIndex];

  return (
    <div className="h-screen flex flex-col bg-[#f8f9fc] relative overflow-hidden">
       {/* Background Decorations */}
       <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[30%] bg-indigo-100/40 rounded-full blur-[80px] pointer-events-none"></div>
       <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[30%] bg-blue-100/40 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Header */}
      <div className="pt-8 px-6 pb-2 flex items-center justify-between relative z-10">
        <button 
            onClick={() => navigate(-1)} 
            className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all"
        >
          <X size={20} strokeWidth={2.5} />
        </button>
        
        {/* Clean Progress Counter (Replaces Bar) */}
        <div className="flex-1 flex justify-center">
           <span className="text-sm font-black text-slate-300 tracking-widest font-mono">
             {currentIndex + 1} / {cards.length}
           </span>
        </div>

        <button 
            onClick={() => setAutoPlay(!autoPlay)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                autoPlay ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'
            }`}
        >
          {autoPlay ? <Volume2 size={20} strokeWidth={2.5} /> : <VolumeX size={20} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Card Area */}
      <div className="flex-1 flex flex-col items-center justify-center perspective-1000 px-6 py-4 relative z-10">
        <div 
          className={`relative w-full max-w-xs sm:max-w-sm aspect-[3/4] max-h-[500px] transition-transform duration-500 transform-style-3d cursor-pointer group ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front (German) - White Clean Design */}
          <div className="absolute inset-0 w-full h-full rounded-[2.5rem] shadow-2xl shadow-indigo-200/40 backface-hidden flex flex-col items-center justify-center p-8 text-center bg-white border border-white/60">
            
            {/* Main Word */}
            <h2 className="relative z-10 text-5xl font-black mb-6 text-slate-800 drop-shadow-sm break-words w-full leading-tight select-none">
                {activeCard.front}
            </h2>
            
            {/* Description */}
            {activeCard.frontDesc && (
                <p className="relative z-10 text-slate-400 font-bold text-lg leading-relaxed max-w-[90%]">
                    {activeCard.frontDesc}
                </p>
            )}

            <button 
              onClick={(e) => { e.stopPropagation(); speak(activeCard.front); }}
              className="relative z-10 mt-10 w-14 h-14 rounded-full bg-slate-50 hover:bg-slate-100 text-indigo-500 flex items-center justify-center transition-all active:scale-95"
            >
              <Volume2 size={24} />
            </button>
            
            <p className="absolute bottom-8 text-slate-300 text-xs font-bold uppercase tracking-widest">Tap to flip</p>
          </div>

          {/* Back (English) - White */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-200/40 border border-white/60 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
            {/* Removed top colored bar for cleaner look */}
            
            <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Meaning</span>
            
            <h2 className="text-3xl font-black text-slate-800 mb-4">{activeCard.back}</h2>
            
            <div className="w-12 h-1 bg-slate-100 rounded-full mb-6"></div>
            
            <p className="text-slate-500 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl w-full">
                {activeCard.backDesc || "No additional notes."}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Controls - 3 Buttons */}
      <div className="px-6 pb-10 pt-2 relative z-10">
        <div className="grid grid-cols-3 gap-3">
          {/* Hard / 不认识 - White with Red */}
          <button 
            onClick={() => handleCardUpdate(CardStatus.New)}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-3xl bg-white border-2 border-rose-50 shadow-lg shadow-rose-100 text-rose-500 hover:bg-rose-50 active:scale-95 transition-all"
          >
            <div className="p-2 bg-rose-50 rounded-xl">
                <RotateCcw size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xs font-black">Hard</span>
          </button>

          {/* Know / 认识 - White with Blue */}
          <button 
            onClick={() => handleCardUpdate(CardStatus.Learning)}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-3xl bg-white border-2 border-blue-50 shadow-lg shadow-blue-100 text-blue-500 hover:bg-blue-50 active:scale-95 transition-all"
          >
            <div className="p-2 bg-blue-50 rounded-xl">
                <BookOpen size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xs font-black">Know</span>
          </button>

          {/* Easy / 熟悉 - White with Green (Outline style) */}
          <button 
            onClick={() => handleCardUpdate(CardStatus.Mastered)}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-3xl bg-white border-2 border-emerald-50 shadow-lg shadow-emerald-100 text-emerald-500 hover:bg-emerald-50 active:scale-95 transition-all"
          >
            <div className="p-2 bg-emerald-50 rounded-xl">
                <Check size={24} strokeWidth={3} />
            </div>
            <span className="text-xs font-black">Easy</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudyMode;