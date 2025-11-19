'use client';

import { useState, useEffect } from 'react';
import Board from '@/components/Board';
import Header from '@/components/Header';

export default function Home() {
  const [tasks, setTasks] = useState([]);

  
  useEffect(() => {
    fetch("/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = async (task) => {
    const res = await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify(task)
    });

    const newTask = await res.json();
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = async (id, updatedTask) => {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(updatedTask)
    });

    const newTask = await res.json();

    setTasks(prev => prev.map(t => t._id === id ? newTask : t));
  };

  const deleteTask = async (id) => {
    if (!confirm("Are you sure?")) return;

    await fetch(`/api/tasks/${id}`, { method: "DELETE" });

    setTasks(prev => prev.filter(t => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-[#B5C7EB]">
      <Header />
      <Board 
        tasks={tasks}
        onAddTask={addTask}
        onUpdateTask={updateTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}
