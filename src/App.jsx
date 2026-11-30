import { useState, useEffect } from "react";
import Header from "./Header";
import TaskForm from "./TaskForm";
import Board from "./Board";
import ProfileFinder from "./ProfileFinder";

const KEY = "taskflow.tasks";
const NEXT = { todo: "doing", doing: "done" };

function App() {
  const [tasks, setTasks] = useState(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, priority) =>
    setTasks([...tasks, { id: Date.now(), title, priority, status: "todo" }]);

  const moveTask = (id) =>
    setTasks(
      tasks.map((t) =>
        t.id === id && NEXT[t.status] ? { ...t, status: NEXT[t.status] } : t
      )
    );

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <>
      <Header count={tasks.length} />
      <TaskForm onAdd={addTask} />
      <Board tasks={tasks} onMove={moveTask} onDelete={deleteTask} />
      <ProfileFinder />
    </>
  );
}

export default App;