'use client';
import { useState, useEffect } from 'react';

export default function FocusTimer() {
  const [seconds, setSeconds] = useState(50 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0 && isActive) {
      alert(isBreak ? "Break over! Back to work." : "Focus session over — take a 10 min break!");
      setIsBreak(!isBreak);
      setSeconds(isBreak ? 50 * 60 : 10 * 60);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, isBreak]);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold">{isBreak ? 'Break Time' : 'Focus Time'}</h2>
      <div className="text-3xl my-2">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2, '0')}</div>
      <button onClick={() => setIsActive(!isActive)}
        className="px-4 py-2 bg-blue-600 text-white rounded">{isActive ? "Pause" : "Start"}</button>
      {!isActive && <button onClick={() => { setSeconds(50*60); setIsBreak(false); }}
        className="ml-2 px-3 py-1 bg-gray-300 rounded">Reset</button>}
    </div>
  );
}
