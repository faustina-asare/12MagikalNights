
import React from 'react';
import { Sparkles } from 'lucide-react';
import { ColorTheme, THEMES } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  theme?: ColorTheme;
}

const Layout: React.FC<LayoutProps> = ({ children, theme = THEMES[0] }) => {
  const hex = theme.hex;

  return (
    <div 
      className="min-h-screen relative overflow-hidden flex flex-col items-center p-4 md:p-8 transition-colors duration-1000"
      style={{ 
        background: `linear-gradient(135deg, #ffffff 0%, ${hex}11 50%, ${hex}22 100%)` 
      }}
    >
      {/* Decorative elements */}
      <div 
        className="absolute top-[-50px] left-[-50px] w-64 h-64 rounded-full blur-[80px] opacity-30 pointer-events-none"
        style={{ backgroundColor: hex }}
      ></div>
      <div 
        className="absolute bottom-[-50px] right-[-50px] w-80 h-80 rounded-full blur-[100px] opacity-40 pointer-events-none"
        style={{ backgroundColor: hex }}
      ></div>
      
      {/* Animated sparkles */}
      <div className="sparkle top-10 left-[10%]" style={{ animationDelay: '0s' }}>
        <Sparkles style={{ color: hex }} className="w-4 h-4 opacity-40" />
      </div>
      <div className="sparkle top-40 right-[15%]" style={{ animationDelay: '0.5s' }}>
        <Sparkles style={{ color: hex }} className="w-5 h-5 opacity-60" />
      </div>
      <div className="sparkle bottom-20 left-[20%]" style={{ animationDelay: '1.2s' }}>
        <Sparkles style={{ color: hex }} className="w-6 h-6 opacity-40" />
      </div>
      <div className="sparkle bottom-40 right-[10%]" style={{ animationDelay: '0.8s' }}>
        <Sparkles style={{ color: hex }} className="w-4 h-4 opacity-60" />
      </div>
      
      <main className="w-full max-w-4xl relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {children}
      </main>
      
      <footer 
        className="mt-12 text-sm font-medium tracking-widest uppercase pb-8"
        style={{ color: hex, opacity: 0.5 }}
      >
        &copy; 12 Magical Date Nights • Built for Love
      </footer>
    </div>
  );
};

export default Layout;
