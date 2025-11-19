import React, { useState, useEffect } from 'react';
import FarmScene from './components/FarmScene';
import { TimeOfDay, StoryState } from './types';
import { generateStory } from './services/geminiService';
import { Play, Pause, Sun, Moon, Zap, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [speed, setSpeed] = useState<number>(1.0); // 0 to 2
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(TimeOfDay.DAY);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [story, setStory] = useState<StoryState>({
    text: "Click the magic wand to hear what the cow is thinking!",
    loading: false,
    error: null
  });

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const toggleTime = () => {
    setTimeOfDay(prev => prev === TimeOfDay.DAY ? TimeOfDay.NIGHT : TimeOfDay.DAY);
  };

  const handleGenerateStory = async () => {
    setStory(prev => ({ ...prev, loading: true, error: null }));
    const text = await generateStory(isPlaying ? speed : 0, timeOfDay);
    setStory({ text, loading: false, error: null });
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 md:p-8 transition-colors duration-500 ${
      timeOfDay === TimeOfDay.DAY ? 'bg-amber-50' : 'bg-slate-900 text-white'
    }`}>
      
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${timeOfDay === TimeOfDay.DAY ? 'text-amber-900' : 'text-amber-100'}`}>
          Moo-ve It!
        </h1>
        <p className={`text-sm opacity-80 ${timeOfDay === TimeOfDay.DAY ? 'text-amber-800' : 'text-amber-200'}`}>
          The adventures of a cow and his trusty steed.
        </p>
      </div>

      {/* Main Stage */}
      <div className="w-full max-w-4xl aspect-[4/3] md:aspect-[16/9] mb-6">
        <FarmScene 
          speed={speed} 
          timeOfDay={timeOfDay} 
          isPlaying={isPlaying} 
        />
      </div>

      {/* Controls Container */}
      <div className={`w-full max-w-4xl rounded-2xl p-6 shadow-lg transition-colors duration-500 ${
          timeOfDay === TimeOfDay.DAY ? 'bg-white' : 'bg-slate-800 border border-slate-700'
        }`}>
        
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          
          {/* Playback Controls */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-center">
            <button 
              onClick={togglePlay}
              className={`p-4 rounded-full transition-all active:scale-95 shadow-md ${
                isPlaying 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>

            <button 
              onClick={toggleTime}
              className={`p-4 rounded-full transition-all active:scale-95 shadow-md ${
                timeOfDay === TimeOfDay.DAY 
                  ? 'bg-sky-200 text-sky-800 hover:bg-sky-300' 
                  : 'bg-indigo-900 text-indigo-200 hover:bg-indigo-800 border border-indigo-700'
              }`}
              aria-label="Toggle Day/Night"
            >
              {timeOfDay === TimeOfDay.DAY ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>

          {/* Speed Slider */}
          <div className="flex flex-col w-full md:w-1/3 gap-2">
             <div className="flex justify-between items-center">
                <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                   timeOfDay === TimeOfDay.DAY ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  <Zap size={14} /> Speed
                </span>
                <span className={`text-xs font-mono ${
                   timeOfDay === TimeOfDay.DAY ? 'text-gray-500' : 'text-gray-400'
                }`}>{speed.toFixed(1)}x</span>
             </div>
             <input 
               type="range" 
               min="0.2" 
               max="2.5" 
               step="0.1" 
               value={speed} 
               onChange={(e) => setSpeed(parseFloat(e.target.value))}
               className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
             />
          </div>

          {/* Story Generator */}
          <div className="w-full md:w-auto flex flex-col gap-2 items-center md:items-end">
             <button 
                onClick={handleGenerateStory}
                disabled={story.loading}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${
                  story.loading 
                    ? 'bg-gray-100 text-gray-400' 
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-purple-200'
                }`}
             >
                <Sparkles size={18} className={story.loading ? "animate-spin" : ""} />
                {story.loading ? "Thinking..." : "Cow's Thoughts"}
             </button>
          </div>

        </div>

        {/* Story Output */}
        <div className={`mt-6 p-4 rounded-xl border text-center transition-all duration-300 relative overflow-hidden ${
           timeOfDay === TimeOfDay.DAY 
             ? 'bg-amber-50 border-amber-100 text-amber-900' 
             : 'bg-slate-900 border-slate-700 text-slate-300'
        }`}>
           <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
           <p className="text-lg font-medium italic font-serif">
             "{story.text}"
           </p>
        </div>

      </div>
    </div>
  );
};

export default App;