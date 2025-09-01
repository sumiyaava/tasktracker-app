import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

const API = import.meta.env.VITE_API || "http://localhost:5000/api";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    const res = await fetch(`${API}/tasks`);
    setTasks(await res.json());
  };

  useEffect(() => { load(); }, []);

  const addTask = async (task) => {
    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task)
    });
    if (res.ok) {
      const newT = await res.json();
      setTasks([newT, ...tasks]);
    }
  };

  const toggle = async (id) => {
    const res = await fetch(`${API}/tasks/${id}`, { method: "PATCH" });
    if (res.ok) {
      const updated = await res.json();
      setTasks(tasks.map(t => t._id === id ? updated : t));
    }
  };

  const remove = async (id) => {
    const res = await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
    if (res.ok) setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 text-white-400 p-4 text-center text-3xl font-bold">TaskTracker</header>
      <main className="max-w-2xl mx-auto p-4">
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggle} onDelete={remove} />
      </main>
    </div>
  );
}
