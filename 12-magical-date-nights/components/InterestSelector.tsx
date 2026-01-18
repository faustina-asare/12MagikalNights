
import React, { useState } from 'react';
import { DateInterest, ColorTheme } from '../types';
import { Check, Plus, ArrowRight, Stars } from 'lucide-react';

interface InterestSelectorProps {
  name: string;
  interests: DateInterest[];
  theme: ColorTheme;
  onFinished: (interests: DateInterest[]) => void;
}

const InterestSelector: React.FC<InterestSelectorProps> = ({ name, interests, theme, onFinished }) => {
  const [localInterests, setLocalInterests] = useState<DateInterest[]>(interests);
  const [customValue, setCustomValue] = useState('');

  const toggleInterest = (id: string) => {
    setLocalInterests(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const addCustom = () => {
    if (!customValue.trim()) return;
    const newItem: DateInterest = {
      id: Date.now().toString(),
      label: customValue.trim(),
      selected: true,
      custom: true
    };
    setLocalInterests(prev => [...prev, newItem]);
    setCustomValue('');
  };

  const selectedCount = localInterests.filter(i => i.selected).length;

  return (
    <div className="space-y-8 py-8 animate-in fade-in slide-in-from-bottom-10">
      <div className="text-center space-y-2">
        <h2 className="font-header text-3xl md:text-5xl font-bold" style={{ color: theme.hex }}>
          12 Magical Date Nights <br />
          <span style={{ opacity: 0.7 }} className="italic">with {name}</span>
        </h2>
        <p className="font-medium opacity-60" style={{ color: theme.hex }}>Select activities you'd love to do, or add your own!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {localInterests.map((interest) => (
          <button
            key={interest.id}
            onClick={() => toggleInterest(interest.id)}
            style={{ 
              borderColor: interest.selected ? theme.hex : `${theme.hex}22`,
              backgroundColor: interest.selected ? theme.hex : 'rgba(255,255,255,0.6)',
              color: interest.selected ? '#ffffff' : theme.hex,
              boxShadow: interest.selected ? `0 4px 12px ${theme.hex}33` : 'none'
            }}
            className="flex items-center justify-between p-4 rounded-2xl border-2 transition-all group"
          >
            <span className="text-sm font-semibold truncate">{interest.label}</span>
            {interest.selected ? (
              <Check className="w-5 h-5 flex-shrink-0" />
            ) : (
              <div className="w-5 h-5 rounded-full border flex-shrink-0 opacity-30 group-hover:opacity-100" style={{ borderColor: theme.hex }} />
            )}
          </button>
        ))}
        
        <div style={{ borderColor: `${theme.hex}44`, backgroundColor: 'rgba(255,255,255,0.3)' }} className="flex items-center p-2 gap-2 rounded-2xl border-2 border-dashed focus-within:bg-white transition-all">
          <input
            type="text"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            placeholder="Add something custom..."
            style={{ color: theme.hex }}
            className="flex-1 bg-transparent px-2 text-sm focus:outline-none font-medium placeholder:opacity-30"
          />
          <button
            onClick={addCustom}
            style={{ backgroundColor: `${theme.hex}22`, color: theme.hex }}
            className="p-2 rounded-xl hover:opacity-80 transition-opacity"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-sm px-4">
        <button
          onClick={() => onFinished(localInterests)}
          style={{ 
            backgroundColor: theme.hex,
            boxShadow: `0 15px 35px -5px ${theme.hex}55`
          }}
          className="w-full text-white font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2 group text-lg"
        >
          {selectedCount > 0 ? (
             <>Generate My Magic Plan <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
          ) : (
            <>Skip & Create Manual Plan <Stars className="w-5 h-5" /></>
          )}
        </button>
      </div>
      
      {/* Spacer for sticky button */}
      <div className="h-24"></div>
    </div>
  );
};

export default InterestSelector;
