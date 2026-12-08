import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Premium Study Tracker</h1>
        <p className="text-slate-400">Your Pomodoro companion</p>
        <div className="text-2xl font-bold text-white mb-4">Count: {count}</div>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors"
        >
          Start Studying
        </button>
      </div>
    </div>
  );
}