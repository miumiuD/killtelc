import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pause, Play, SkipForward, SkipBack } from 'lucide-react';
import { Theme } from '../types';
import { getThemes } from '../services/storageService';

const PodcastMode: React.FC = () => {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<Theme | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Refs to handle loop logic without stale closures
  const playingRef = useRef(false);
  const indexRef = useRef(0);
  const cardsRef = useRef<Theme['cards']>([]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const allThemes = getThemes();
    const found = allThemes.find(t => t.id === themeId);
    if (found) {
      setTheme(found);
      cardsRef.current = found.cards;
      indexRef.current = 0;
    }
  }, [themeId]);

  const speak = (text: string, lang: string): Promise<void> => {
    return new Promise((resolve) => {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9; // Slightly slower for learning
      
      utterance.onend = () => {
        resolve();
      };
      utterance.onerror = () => {
        resolve(); // Resolve anyway to continue loop
      };

      window.speechSynthesis.speak(utterance);
    });
  };

  const playLoop = async () => {
    if (!playingRef.current || cardsRef.current.length === 0) return;

    const card = cardsRef.current[indexRef.current];
    setCurrentIndex(indexRef.current);

    // 1. Speak German
    await speak(card.front, 'de-DE');
    if (!playingRef.current) return;

    // 2. Pause briefly
    await new Promise(r => setTimeout(r, 800));
    if (!playingRef.current) return;

    // 3. Speak English
    await speak(card.back, 'en-US');
    if (!playingRef.current) return;

    // 4. Pause before next card
    await new Promise(r => setTimeout(r, 1500));
    if (!playingRef.current) return;

    // 5. Advance Index
    indexRef.current = (indexRef.current + 1) % cardsRef.current.length;
    
    // 6. Recursively call loop
    playLoop();
  };

  const togglePlay = () => {
    if (isPlaying) {
      // Stop
      setIsPlaying(false);
      playingRef.current = false;
      window.speechSynthesis.cancel();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    } else {
      // Start
      setIsPlaying(true);
      playingRef.current = true;
      playLoop();
    }
  };

  const skip = (direction: 'next' | 'prev') => {
    window.speechSynthesis.cancel();
    if (direction === 'next') {
      indexRef.current = (indexRef.current + 1) % cardsRef.current.length;
    } else {
      indexRef.current = indexRef.current === 0 ? cardsRef.current.length - 1 : indexRef.current - 1;
    }
    setCurrentIndex(indexRef.current);
    
    // If was playing, restart loop from new index
    if (isPlaying) {
        // Small delay to allow cancellation to take effect
        setTimeout(() => playLoop(), 100);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      playingRef.current = false;
      window.speechSynthesis.cancel();
    };
  }, []);

  if (!theme) return <div>Loading...</div>;

  const activeCard = theme.cards[currentIndex];

  return (
    <div className="h-full flex flex-col bg-slate-900 text-white">
      {/* Header */}
      <div className="p-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-white/10">
          <ArrowLeft className="text-white" />
        </button>
        <span className="font-bold text-sm tracking-wider uppercase text-slate-400">Podcast Mode</span>
      </div>

      {/* Visualizer / Card Display */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-64 h-64 rounded-full bg-indigo-500/20 flex items-center justify-center mb-8 relative">
            {isPlaying && (
                <>
                 <div className="absolute w-full h-full rounded-full border-2 border-indigo-500/30 animate-[ping_3s_linear_infinite]"></div>
                 <div className="absolute w-3/4 h-3/4 rounded-full border border-indigo-400/30 animate-[ping_2s_linear_infinite]"></div>
                </>
            )}
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 shadow-2xl shadow-indigo-500/50 flex items-center justify-center text-4xl font-bold">
                {theme.title.charAt(0)}
            </div>
        </div>

        <h2 className="text-3xl font-bold mb-2 transition-all duration-300">{activeCard.front}</h2>
        <p className="text-xl text-slate-400 transition-all duration-300">{activeCard.back}</p>
      </div>

      {/* Controls */}
      <div className="bg-slate-800 rounded-t-3xl p-8">
        <div className="flex items-center justify-between max-w-xs mx-auto">
            <button onClick={() => skip('prev')} className="text-slate-400 hover:text-white transition-colors">
                <SkipBack size={32} />
            </button>
            
            <button 
                onClick={togglePlay}
                className="w-20 h-20 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:scale-105 transition-transform text-white"
            >
                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" ml-1 />}
            </button>

            <button onClick={() => skip('next')} className="text-slate-400 hover:text-white transition-colors">
                <SkipForward size={32} />
            </button>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6 font-mono">
            {currentIndex + 1} / {theme.cards.length}
        </p>
      </div>
    </div>
  );
};

export default PodcastMode;