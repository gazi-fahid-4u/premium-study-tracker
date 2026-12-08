import { useState, useEffect } from 'react';
import type { AppState } from './types';
import { loadState, calculateDailyMinutes } from './types';

export function Dashboard() {
  const [state, setState] = useState<AppState>(loadState());
  const [activeDate] = useState(new Date().toISOString().split('T')[0]);

  const dailyMinutes = calculateDailyMinutes(state, activeDate);
  
  useEffect(() => {
    const handleStorageChange = () => {
      setState(loadState());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return null;
}