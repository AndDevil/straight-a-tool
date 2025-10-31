'use client';
import { useState, useEffect } from 'react';

export default function DailyCheckin() {
  const [showPopup, setShowPopup] = useState(false);
  const [completed, setCompleted] = useState(null);
  const [reason, setReason] = useState('');
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    // Show at end of day
    const hour = new Date().getHours();
    if (hour >= 21) setShowPopup(true);
  }, []);

  function saveCheckin() {
    localStorage.setItem(`checkin-${today}`, JSON.stringify({completed, reason}));
    setShowPopup(false);
  }

  if (!showPopup) return null;
  return (
    <div className="fixed z-50 inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-xl">
        <h3 className="font-semibold mb-2">Daily Check-in</h3>
        <div>
          <label>Did you complete your tasks?</label>
          <select className="ml-2 border p-1 rounded" onChange={e => setCompleted(e.target.value)}>
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        {completed === "no" && (
          <div className="mt-2">
            <label>Why not?</label>
            <input type="text" className="border p-1 rounded w-full" value={reason}
              onChange={e => setReason(e.target.value)} />
          </div>
        )}
        <button onClick={saveCheckin} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </div>
    </div>
  );
}
