'use client';
import { useEffect, useState } from 'react';
import { storage } from '../lib/storage';

export default function TaskList() {
  // State to hold today's date (set client-side)
  const [today, setToday] = useState('');
  // List of tasks for today
  const [tasks, setTasks] = useState([]);

  // Set 'today' after mount to avoid hydration mismatches
  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
  }, []);

  // Every time today changes, load today's tasks from storage
  useEffect(() => {
    if (today) {
      setTasks(storage.getTasks().filter(t => t.date === today));
    }
  }, [today]);

  // Mark as completed and refresh
  function markComplete(id) {
    storage.updateTask(id, { completed: true });
    setTasks(storage.getTasks().filter(t => t.date === today));
  }

  return (
    <div className="mb-8">
      <h2 className="mb-2 font-semibold">Today's Tasks</h2>
      {tasks.length === 0 ? (
        <div className="italic text-gray-400">No tasks yet.</div>
      ) : (
        tasks.map(task => (
          <div key={task.id} className="flex items-center gap-2 my-2">
            <span
              className={task.completed ? "line-through text-gray-500" : ""}
            >
              {task.title} {task.time && `@${task.time}`}
            </span>
            <button
              disabled={task.completed}
              onClick={() => markComplete(task.id)}
              className={`px-2 py-1 rounded ${
                task.completed
                  ? "bg-gray-400"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              {task.completed ? "Done" : "Mark Done"}
            </button>
          </div>
        ))
      )}
    </div>
  );
}
