import { useState, useEffect, useRef } from 'react';
import { AppState, loadState, saveState, calculateDailyMinutes } from './types';

export function Dashboard() {
  const [state, setState] = useState<AppState>(loadState());
  const [activeDate] = useState(new Date().toISOString().split('T')[0]);

  const dailyMinutes = calculateDailyMinutes(state, activeDate);
  const progressPercent = Math.min(100, (dailyMinutes / state.dailyTarget) * 100);
  
  const today = new Date();
  const dayOfWeek = today.getDay();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - dayOfWeek);
  
  const weekMinutes = [...Array(7)].reduce((sum, _, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    return sum + calculateDailyMinutes(state, dateStr);
  }, 0);

  useEffect(() => {
    const handleStorageChange = () => {
      setState(loadState());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return null;
}