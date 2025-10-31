'use client';

import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import FocusTimer from "../components/FocusTimer";
import DailyCheckin from "../components/DailyCheckin";


export default function Home() {
  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Straight-A Student Scheduler</h1>
      <TaskInput refreshTasks={() => window.location.reload()} />
      <TaskList />
      <FocusTimer />
      <DailyCheckin />
    </main>
  );
}
