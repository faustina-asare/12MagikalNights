
import React, { useState } from 'react';
import { Heart, Check, Sparkles } from 'lucide-react';
import { THEMES, ColorTheme } from '../types';

interface WelcomeProps {
  onStart: (name: string, theme: ColorTheme) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(THEMES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim(), selectedTheme);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 py-10 md:py-20 animate-in fade-in duration-1000">
      <div className="relative group">
        <Heart 
          style={{ color: selectedTheme.hex, fill: `${selectedTheme.hex}22` }} 
          className="w-28 h-28 animate-pulse transition-all duration-700 hover:scale-110" 
        />
        <div style={{ color: selectedTheme.hex }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-3xl drop-shadow-sm">12</div>
      </div>
      
      <div className="space-y-4">
        <h1 style={{ color: selectedTheme.hex }} className="font-header text-5xl md:text-7xl font-bold tracking-tight transition-colors duration-500">
          12 Magical <br />
          <span style={{ opacity: 0.8 }} className="font-script text-6xl md:text-8xl lowercase -mt-4 block">Date Nights</span>
        </h1>
        <p style={{ color: selectedTheme.hex, opacity: 0.7 }} className="text-lg font-medium max-w-md mx-auto transition-colors duration-500 leading-relaxed">
          Plan a year of breathtaking memories, perfectly matched to your favorite vibe.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col space-y-10 pt-4">
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 block" style={{ color: selectedTheme.hex }}>What is your name, beautiful?</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name..."
            className="w-full px-6 py-5 rounded-[2rem] border-2 bg-white/40 backdrop-blur-md focus:outline-none focus:ring-8 focus:ring-opacity-5 transition-all text-center text-xl font-semibold placeholder:opacity-20"
            style={{ 
              borderColor: `${selectedTheme.hex}33`,
              color: selectedTheme.hex,
              boxShadow: name.trim() ? `0 20px 40px -15px ${selectedTheme.hex}44` : 'none'
            }}
            autoFocus
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50" style={{ color: selectedTheme.hex }}>Select Your Vibe</p>
            
            <div className="flex flex-wrap justify-center gap-5">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setSelectedTheme(theme)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all transform hover:scale-125 active:scale-95 shadow-lg border-4 border-white ${
                    selectedTheme.id === theme.id ? 'ring-4 ring-offset-2' : 'hover:ring-2 opacity-80 hover:opacity-100'
                  }`}
                  style={{ 
                    backgroundColor: theme.hex,
                    // Fixed: ringColor is not a valid CSS property, using Tailwind CSS variable instead
                    ['--tw-ring-color' as any]: `${theme.hex}66`,
                    transform: selectedTheme.id === theme.id ? 'scale(1.2)' : 'scale(1)'
                  }}
                  title={theme.name}
                >
                  {selectedTheme.id === theme.id && <Check className="w-6 h-6 text-white drop-shadow-md" />}
                </button>
              ))}
            </div>
            <p className="text-sm font-bold tracking-widest uppercase opacity-70" style={{ color: selectedTheme.hex }}>
              {selectedTheme.name}
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={!name.trim()}
          style={{ 
            backgroundColor: selectedTheme.hex,
            boxShadow: `0 25px 50px -12px ${selectedTheme.hex}77`
          }}
          className="group relative overflow-hidden text-white font-bold py-6 rounded-[2.5rem] transition-all transform hover:scale-105 hover:-translate-y-1 active:scale-95 text-xl disabled:opacity-30 disabled:pointer-events-none"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            Start Planning <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </form>
    </div>
  );
};

export default Welcome;
