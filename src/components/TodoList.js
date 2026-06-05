"use client";

import { useEffect, useState } from "react";
import { Plus, Trash, Edit, Check, X, Search, ListTodo, ClipboardCheck, Info } from "lucide-react";
import { dbOps } from "@/utils/firebase.js";

export default function TodoList() {
  // States
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [toast, setToast] = useState(null);

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Show dynamic toast popup
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadTasks = async () => {
    setLoading(true);
    const data = await dbOps.getTasks();
    setTasks(data);
    setLoading(false);
  };

  // Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const added = await dbOps.addTask(newTitle.trim());
    setTasks([added, ...tasks]);
    setNewTitle("");
    showToast("Task added successfully!");
  };

  // Toggle Completion
  const handleToggleComplete = async (id, currentCompleted) => {
    const nextVal = !currentCompleted;
    await dbOps.toggleTask(id, nextVal);
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: nextVal } : t));
    
    if (nextVal) {
      showToast("Task marked as completed! 🎉");
    } else {
      showToast("Task marked as incomplete.", "info");
    }
  };

  // Start Inline Editing
  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
  };

  // Cancel Inline Editing
  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
  };

  // Save Task Edit
  const handleSaveEdit = async (id) => {
    if (!editTitle.trim()) return;

    await dbOps.editTask(id, editTitle.trim());
    setTasks(tasks.map(t => t.id === id ? { ...t, title: editTitle.trim() } : t));
    setEditId(null);
    setEditTitle("");
    showToast("Task title updated successfully!");
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (!confirmed) return;

    await dbOps.deleteTask(id);
    setTasks(tasks.filter(t => t.id !== id));
    showToast("Task deleted successfully.", "info");
  };

  // Filter tasks based on Search Query
  const searchedTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Split tasks into Pending vs Completed
  const pendingTasks = searchedTasks.filter(t => !t.completed);
  const completedTasks = searchedTasks.filter(t => t.completed);

  // Stats for progress bar
  const totalTasks = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const percentComplete = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Interactive Toast Notifications */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} style={{ border: "none", background: "none", color: "inherit", cursor: "pointer" }}>
            <X size={14} />
          </button>
        </div>
      )}

      {/* Real-time Task Completion Progress Bar */}
      <div className="card">
        <h2 style={{ fontSize: "1.1rem", color: "var(--navy-blue)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
          <ClipboardCheck size={20} style={{ color: "var(--steel-blue)" }} />
          Task Progress Dashboard
        </h2>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-grey)", marginBottom: "0.5rem", fontWeight: "bold" }}>
          <span>{completedCount} of {totalTasks} tasks completed</span>
          <span>{percentComplete}% Completed</span>
        </div>
        <div style={{ width: "100%", height: "10px", backgroundColor: "var(--border-color)", borderRadius: "9999px", overflow: "hidden" }}>
          <div
            style={{
              width: `${percentComplete}%`,
              height: "100%",
              backgroundColor: "var(--steel-blue)",
              borderRadius: "9999px",
              transition: "width 0.4s ease-out"
            }}
          ></div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        
        {/* Left Side: Create Task & Search */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          {/* Create Task Form */}
          <div className="card">
            <h2 style={{ fontSize: "1.2rem", color: "var(--navy-blue)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <ListTodo size={20} />
              Create New Task
            </h2>
            
            <form onSubmit={handleAddTask} style={{ display: "flex", gap: "0.75rem" }}>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter task name here..."
                className="input-field"
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                <Plus size={16} /> Add
              </button>
            </form>
          </div>

          {/* Search Box */}
          <div className="card" style={{ padding: "1rem 1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
              <Search size={16} style={{ position: "absolute", left: "1rem", color: "#888" }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks by name..."
                className="input-field"
                style={{ paddingLeft: "2.5rem", width: "100%" }}
              />
            </div>
          </div>

        </div>

        {/* Right Side: Pending & Completed Task Lists */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          {/* PENDING TASKS LIST */}
          <div className="card">
            <h3 style={{ fontSize: "1.1rem", color: "var(--navy-blue)", borderBottom: "2px solid var(--border-color)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>
              Pending Tasks ({pendingTasks.length})
            </h3>
            
            {loading ? (
              <p style={{ textAlign: "center", color: "var(--text-grey)" }}>Loading tasks...</p>
            ) : pendingTasks.length === 0 ? (
              <p style={{ color: "var(--text-grey)", fontSize: "0.9rem", fontStyle: "italic", textAlign: "center", padding: "1.5rem" }}>
                No pending tasks found.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {pendingTasks.map(task => (
                  <div key={task.id} className="todo-item">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task.id, task.completed)}
                      style={{ cursor: "pointer", width: "18px", height: "18px" }}
                    />

                    {editId === task.id ? (
                      <div style={{ display: "flex", flex: 1, gap: "0.5rem" }}>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="input-field"
                          style={{ padding: "0.25rem 0.5rem", fontSize: "0.9rem" }}
                        />
                        <button onClick={() => handleSaveEdit(task.id)} className="btn btn-secondary" style={{ padding: "0.25rem 0.5rem" }}>
                          <Check size={14} />
                        </button>
                        <button onClick={cancelEdit} className="btn btn-secondary" style={{ padding: "0.25rem 0.5rem" }}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <span className="todo-text">{task.title}</span>
                    )}

                    {editId !== task.id && (
                      <div style={{ display: "flex", gap: "0.25rem" }}>
                        <button onClick={() => startEdit(task)} className="btn-icon" title="Edit Task Title">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => handleDeleteTask(task.id)} className="btn-icon btn-icon-delete" title="Delete Task">
                          <Trash size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* COMPLETED TASKS LIST */}
          <div className="card">
            <h3 style={{ fontSize: "1.1rem", color: "var(--navy-blue)", borderBottom: "2px solid var(--border-color)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>
              Completed Tasks ({completedTasks.length})
            </h3>

            {loading ? (
              <p style={{ textAlign: "center", color: "var(--text-grey)" }}>Loading tasks...</p>
            ) : completedTasks.length === 0 ? (
              <p style={{ color: "var(--text-grey)", fontSize: "0.9rem", fontStyle: "italic", textAlign: "center", padding: "1.5rem" }}>
                No completed tasks found.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {completedTasks.map(task => (
                  <div key={task.id} className="todo-item todo-item-completed">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task.id, task.completed)}
                      style={{ cursor: "pointer", width: "18px", height: "18px" }}
                    />
                    
                    <span className="todo-text todo-text-strikethrough">{task.title}</span>

                    <button onClick={() => handleDeleteTask(task.id)} className="btn-icon btn-icon-delete" title="Delete Task">
                      <Trash size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
