
import React, { useState } from 'react';
import Layout from './components/Layout';
import Welcome from './components/Welcome';
import InterestSelector from './components/InterestSelector';
import MonthlyPlanner from './components/MonthlyPlanner';
import { AppStep, DateInterest, MonthlyDate, MONTHS, ColorTheme, THEMES } from './types';
import { DEFAULT_INTERESTS } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('welcome');
  const [userName, setUserName] = useState('');
  const [theme, setTheme] = useState<ColorTheme>(THEMES[0]);
  const [interests, setInterests] = useState<DateInterest[]>(DEFAULT_INTERESTS);
  const [plan, setPlan] = useState<MonthlyDate[]>([]);

  const handleStart = (name: string, selectedTheme: ColorTheme) => {
    setUserName(name);
    setTheme(selectedTheme);
    setStep('interests');
  };

  const handleInterestsFinished = (selectedInterests: DateInterest[]) => {
    setInterests(selectedInterests);
    
    // Generate the initial plan
    const selected = selectedInterests.filter(i => i.selected);
    const shuffled = [...selected].sort(() => Math.random() - 0.5);
    
    const newPlan: MonthlyDate[] = MONTHS.map((month, idx) => {
      return {
        month,
        activity: shuffled[idx]?.label || "Select a magical date"
      };
    });
    
    setPlan(newPlan);
    setStep('planner');
  };

  return (
    <Layout theme={theme}>
      {step === 'welcome' && (
        <Welcome onStart={handleStart} />
      )}
      
      {step === 'interests' && (
        <InterestSelector 
          name={userName}
          theme={theme}
          interests={interests} 
          onFinished={handleInterestsFinished} 
        />
      )}
      
      {step === 'planner' && (
        <MonthlyPlanner 
          name={userName}
          theme={theme}
          plan={plan}
          onUpdatePlan={setPlan}
        />
      )}
    </Layout>
  );
};

export default App;
