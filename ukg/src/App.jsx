import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchSortBar from "./components/SearchSortBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Load tasks from localStorage
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[ ]");
    setTasks(storedTasks);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleStatus = (index) => {
    const updated = [...tasks];
    updated[index].status = updated[index].status === "Pending" ? "Complete" : "Pending";
    setTasks(updated);
  };

  const filteredTasks = tasks
    .filter((task) => task.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      return sortOrder === "asc" ? new Date(a.deadline) - new Date(b.deadline) : new Date(b.deadline) - new Date(a.deadline);
    });

  return (
    <div className={darkMode ? "bg-dark text-light min-vh-100" : "bg-light min-vh-100"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="container py-4">
        <TaskForm addTask={addTask} />

        <SearchSortBar search={search} setSearch={setSearch} sortOrder={sortOrder} setSortOrder={setSortOrder} />

        <TaskList tasks={filteredTasks} toggleStatus={toggleStatus} />
      </div>
    </div>
  );
}

export default App;
