import React, { useState, useRef } from 'react';
import { MonthlyDate, ColorTheme } from '../types';
import { Sparkles, Edit2, Check, RefreshCw, Download, Heart } from 'lucide-react';
import html2canvas from 'html2canvas';

interface MonthlyPlannerProps {
  name: string;
  plan: MonthlyDate[];
  theme: ColorTheme;
  onUpdatePlan: (plan: MonthlyDate[]) => void;
}

const MonthlyPlanner: React.FC<MonthlyPlannerProps> = ({ name, plan, theme, onUpdatePlan }) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);
  const plannerRef = useRef<HTMLDivElement>(null);

  const placeholder = "Select a magical date";
  const filledCount = plan.filter(d => d.activity !== placeholder).length;
  const isAnyFilled = filledCount > 0;
  const areAllFilled = filledCount === 12;

  const startEdit = (index: number, val: string) => {
    setEditingIndex(index);
    setEditValue(val === placeholder ? "" : val);
  };

  const saveEdit = (index: number) => {
    const newPlan = [...plan];
    newPlan[index].activity = editValue.trim() || placeholder;
    onUpdatePlan(newPlan);
    setEditingIndex(null);
  };

  const randomizePlan = () => {
    const shuffled = [...plan].sort(() => Math.random() - 0.5);
    const reMapped = plan.map((p, i) => ({
      ...p,
      activity: shuffled[i].activity
    }));
    onUpdatePlan(reMapped);
  };

  const handleSaveImage = async () => {
    if (!plannerRef.current || !isAnyFilled) return;
    
    setIsCapturing(true);
    try {
      await new Promise(r => setTimeout(r, 100));
      
      const canvas = await html2canvas(plannerRef.current, {
        backgroundColor: '#ffffff',
        scale: 3,
        useCORS: true,
        logging: false,
        windowWidth: plannerRef.current.scrollWidth,
        windowHeight: plannerRef.current.scrollHeight,
      });

      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `Magical-Date-Nights-${name.replace(/\s+/g, '-')}.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error("Failed to capture image:", err);
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <div className="space-y-8 py-8 animate-in zoom-in duration-500">
      <div 
        ref={plannerRef} 
        className="p-6 md:p-12 rounded-[3rem] transition-all"
        style={{ 
          background: `linear-gradient(135deg, #ffffff 0%, ${theme.hex}08 50%, ${theme.hex}15 100%)` 
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p style={{ color: theme.hex }} className="font-bold uppercase tracking-[0.3em] text-xs flex items-center gap-2 opacity-80">
              <Sparkles className="w-4 h-4 animate-pulse" /> The 2026 Vision
            </p>
            <h2 style={{ color: theme.hex }} className="font-header text-4xl md:text-6xl font-bold leading-tight">
              12 Magical <br /> 
              <span style={{ opacity: 0.8 }} className="font-script text-5xl md:text-7xl lowercase">Date Nights with {name}</span>
            </h2>
          </div>
          
          {areAllFilled && (
            <button 
              data-html2canvas-ignore
              onClick={randomizePlan}
              style={{ borderColor: `${theme.hex}33`, color: theme.hex }}
              className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-md border-2 rounded-full font-bold hover:bg-white transition-all shadow-sm self-start md:self-end animate-in fade-in zoom-in duration-500"
            >
              <RefreshCw className="w-4 h-4" /> Shuffle Plan
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plan.map((date, idx) => (
            <div 
              key={date.month} 
              style={{ borderColor: `${theme.hex}22` }}
              className="bg-white/95 backdrop-blur-sm rounded-[2.5rem] p-8 border-2 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden flex flex-col min-h-[200px]"
            >
              <div style={{ backgroundColor: `${theme.hex}11` }} className="absolute top-0 right-0 w-32 h-32 rounded-bl-[100px] -z-10 opacity-40 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col">
                  <span style={{ color: theme.hex }} className="font-bold text-[10px] uppercase tracking-[0.2em] opacity-40 mb-1">{date.month}</span>
                  <div className="w-8 h-1 rounded-full" style={{ backgroundColor: theme.hex, opacity: 0.3 }}></div>
                </div>
                
                {editingIndex !== idx && (
                  <div data-html2canvas-ignore className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => startEdit(idx, date.activity)}
                      style={{ backgroundColor: `${theme.hex}15`, color: theme.hex }}
                      className="p-2 rounded-xl transition-all hover:scale-110"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {editingIndex === idx ? (
                <div className="flex-1 flex flex-col gap-3">
                  <textarea
                    autoFocus
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    style={{ color: theme.hex, borderColor: theme.hex }}
                    className="w-full bg-white border-2 rounded-2xl p-4 font-semibold text-sm focus:outline-none min-h-[100px] focus:ring-4 focus:ring-opacity-5"
                    placeholder="Type a date idea..."
                  />
                  <button 
                    onClick={() => saveEdit(idx)}
                    style={{ backgroundColor: theme.hex }}
                    className="w-full text-white rounded-2xl py-3 font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Check className="w-4 h-4" /> Done
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-center">
                  <p style={{ color: theme.hex }} className={`font-bold leading-relaxed ${date.activity === placeholder ? 'italic opacity-20 text-sm' : 'text-xl'}`}>
                    {date.activity}
                  </p>
                  {date.activity !== placeholder && (
                    <div style={{ color: theme.hex }} className="mt-6 flex items-center opacity-20 text-[9px] font-black uppercase tracking-[0.2em]">
                      <Heart className="w-3 h-3 mr-2 fill-current" /> 
                      Sparking Joy
                      <div style={{ backgroundColor: `${theme.hex}44` }} className="h-[1px] flex-1 ml-3"></div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center pb-12">
        <div className="inline-block relative group">
          <button 
            onClick={handleSaveImage}
            disabled={isCapturing || !isAnyFilled}
            style={{ 
              backgroundColor: theme.hex, 
              boxShadow: isAnyFilled ? `0 20px 40px -10px ${theme.hex}66` : 'none' 
            }}
            className={`group relative px-12 py-5 text-white font-bold rounded-[2.5rem] transition-all flex items-center gap-3 mx-auto text-lg ${
              isAnyFilled ? 'hover:scale-105 active:scale-95' : 'opacity-30 cursor-not-allowed grayscale-[0.5]'
            }`}
          >
            {isCapturing ? (
              <>Generating Magic... <RefreshCw className="w-5 h-5 animate-spin" /></>
            ) : (
              <>Save <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" /></>
            )}
          </button>
          
          {!isAnyFilled && (
            <p style={{ color: theme.hex }} className="mt-4 text-[10px] uppercase font-bold tracking-widest opacity-40 animate-pulse">
              Fill at least one date to save ✨
            </p>
          )}
          
          {isAnyFilled && !areAllFilled && (
            <p style={{ color: theme.hex }} className="mt-4 text-[10px] uppercase font-bold tracking-widest opacity-40">
              {filledCount} / 12 months planned
            </p>
          )}

          {areAllFilled && (
            <p style={{ color: theme.hex }} className="mt-4 text-[10px] uppercase font-bold tracking-widest opacity-60">
              Perfect! Your year is fully planned ✨
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MonthlyPlanner;