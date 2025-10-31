// /lib/storage.js
export const storage = {
  getTasks: () => {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
  },
  addTask: (task) => {
    const tasks = storage.getTasks();
    tasks.push({ ...task, id: Date.now(), completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
  },
  updateTask: (id, updates) => {
    let tasks = storage.getTasks();
    tasks = tasks.map(t => t.id === id ? { ...t, ...updates } : t);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  },
  getTodaysTasks: () => {
    const today = new Date().toISOString().split('T')[0];
    return storage.getTasks().filter(t => t.date === today);
  }
};
