"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");

  /* -----------------------------
     Helper: Toast (simple alert)
  ------------------------------*/
  const toast = (message: string) => {
    alert(message);
  };

  /* -----------------------------
     Fetch Tasks
  ------------------------------*/
  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const res = await fetch("http://localhost:4000/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setTasks(data);
  };

  /* -----------------------------
     Add Task
  ------------------------------*/
  const addTask = async () => {
    const token = localStorage.getItem("token");

    if (!title.trim()) {
      toast("Task title required");
      return;
    }

    await fetch("http://localhost:4000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    toast("Task added successfully");
    fetchTasks();
  };

  /* -----------------------------
     Toggle Task Status
  ------------------------------*/
  const toggleTask = async (id: number, completed: boolean) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:4000/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ completed: !completed }),
    });

    toast("Task status updated");
    fetchTasks();
  };

  /* -----------------------------
     Edit Task
  ------------------------------*/
  const editTask = async (id: number, oldTitle: string) => {
    const token = localStorage.getItem("token");
    const newTitle = prompt("Edit task title", oldTitle);

    if (!newTitle) return;

    await fetch(`http://localhost:4000/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: newTitle }),
    });

    toast("Task updated");
    fetchTasks();
  };

  /* -----------------------------
     Delete Task
  ------------------------------*/
  const deleteTask = async (id: number) => {
    const token = localStorage.getItem("token");

    if (!confirm("Delete this task?")) return;

    await fetch(`http://localhost:4000/tasks/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    toast("Task deleted");
    fetchTasks();
  };

  /* -----------------------------
     Logout
  ------------------------------*/
  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  /* -----------------------------
     Search + Filter Logic
  ------------------------------*/
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed;

    return matchesSearch && matchesFilter;
  });

  /* -----------------------------
     Load tasks on page load
  ------------------------------*/
  useEffect(() => {
    fetchTasks();
  }, []);

  /* -----------------------------
     UI
  ------------------------------*/
  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h1>Task Dashboard</h1>

      <button onClick={logout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      {/* Add Task */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="New task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "70%" }}
        />
        <button onClick={addTask} style={{ marginLeft: "10px" }}>
          Add
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value as "all" | "completed" | "pending")
        }
        style={{ width: "100%", marginBottom: "20px" }}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      {/* Task List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            <span
              onClick={() => toggleTask(task.id, task.completed)}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>

            {task.completed ? " ✅" : " ❌"}

            <button
              onClick={() => editTask(task.id, task.title)}
              style={{ marginLeft: "10px" }}
            >
              ✏️
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "5px" }}
            >
              🗑
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
