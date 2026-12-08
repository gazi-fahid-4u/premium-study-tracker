export interface Subject {
  id: string;
  name: string;
  color: string;
  targetHours: number;
  icon?: '📚' | '💻' | '🧮' | '🎨' | '🏥' | '📖' | '🎓' | '🔬' | '⚗️';
}

export interface StudySession {
  id: string;
  subjectId: string;
  duration: number; // in minutes
  date: string; // ISO date string
  notes?: string;
  timerType: 'pomodoro' | 'focus';
}

export interface AppState {
  subjects: Subject[];
  sessions: StudySession[];
  theme: 'dark' | 'light';
  pomodoroConfig: {
    workDuration: number; // minutes
    breakDuration: number; // minutes
    longBreakDuration: number; // minutes
    pomodorosPerSession: number;
  };
  dailyTarget: number; // minutes
  streak: number;
  lastActiveDate: string | null;
}

const STORAGE_KEY = 'premium-study-tracker';

export function loadState(): AppState {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load state:', e);
  }
  return getDefaultState();
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

export function getDefaultState(): AppState {
  return {
    subjects: [
      { id: '1', name: 'Mathematics', color: '#3b82f6', targetHours: 10, icon: '🧮' },
      { id: '2', name: 'Computer Science', color: '#8b5cf6', targetHours: 12, icon: '💻' },
      { id: '3', name: 'Physics', color: '#f59e0b', targetHours: 8, icon: '🔬' },
      { id: '4', name: 'Biology', color: '#10b981', targetHours: 6, icon: '🏥' },
      { id: '5', name: 'Chemistry', color: '#ec4899', targetHours: 7, icon: '⚗️' },
    ],
    sessions: [],
    theme: 'dark',
    pomodoroConfig: {
      workDuration: 25,
      breakDuration: 5,
      longBreakDuration: 15,
      pomodorosPerSession: 4,
    },
    dailyTarget: 120, // 2 hours default
    streak: 0,
    lastActiveDate: null,
  };
}

export function calculateDailyMinutes(state: AppState, date: string): number {
  return state.sessions
    .filter((s) => s.date === date)
    .reduce((sum, s) => sum + s.duration, 0);
}

export function calculateWeeklyMinutes(state: AppState, date: string): number {
  const d = new Date(date);
  const dayOfWeek = d.getDay();
  const startOfWeek = new Date(d);
  startOfWeek.setDate(d.getDate() - dayOfWeek);
  
  let total = 0;
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    const dayStr = day.toISOString().split('T')[0];
    total += calculateDailyMinutes(state, dayStr);
  }
  return total;
}

export function calculateTotalMinutes(state: AppState): number {
  return state.sessions.reduce((sum, s) => sum + s.duration, 0);
}

export function getSubjectStats(
  state: AppState,
  subjectId: string,
  date: string
): { duration: number; targetHours: number } {
  const subject = state.subjects.find((s) => s.id === subjectId);
  const duration = state.sessions
    .filter((s) => s.subjectId === subjectId && s.date === date)
    .reduce((sum, s) => sum + s.duration, 0);
  return {
    duration,
    targetHours: subject?.targetHours || 0,
  };
}