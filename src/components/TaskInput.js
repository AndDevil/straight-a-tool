'use client';
import { useState, useEffect } from 'react';
import { storage } from '../lib/storage';

export default function TaskInput({ refreshTasks }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [defaultDate, setDefaultDate] = useState('');

  // Set default date only on client after mount, prevents hydration mismatch
  useEffect(() => {
    setDefaultDate(new Date().toISOString().split('T')[0]);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }
    storage.addTask({
      title: title.trim(),
      date: date || defaultDate,
      time,
    });
    setTitle('');
    setDate('');
    setTime('');
    if (refreshTasks) refreshTasks(); // optional callback to reload tasks
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="border p-1 rounded w-1/3"
        required
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-1 rounded"
        placeholder={defaultDate}
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="border p-1 rounded"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-3 py-1 rounded"
      >
        Add
      </button>
    </form>
  );
}
