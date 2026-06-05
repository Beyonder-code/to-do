"use client";

import { useEffect, useState } from "react";
import { BarChart3, CheckCircle, Clock, CheckSquare, RefreshCw } from "lucide-react";
import { dbOps } from "@/utils/firebase.js";

export default function StatsPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    const data = await dbOps.getTasks();
    setTasks(data);
    setLoading(false);
  };

  // Math totals
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = totalCount - completedCount;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <main className="container-simple" style={{ marginTop: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", color: "var(--navy-blue)", fontWeight: "800" }}>Task Statistics</h1>
          <p style={{ color: "var(--text-grey)", fontSize: "0.95rem" }}>
            A summary of your task status, completion metrics, and database statistics.
          </p>
        </div>
        <button onClick={loadTasks} className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: "0.25rem", padding: "0.5rem 1rem" }}>
          <RefreshCw size={14} /> Refresh Stats
        </button>
      </div>

      {loading ? (
        <div className="card text-center" style={{ padding: "3rem" }}>
          <p style={{ color: "var(--text-grey)" }}>Loading database statistics...</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          
          {/* Summary Grid cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {/* Total Tasks Card */}
            <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: 0 }}>
              <div style={{ background: "var(--light-blue)", color: "var(--steel-blue)", width: "3.5rem", height: "3.5rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", padding: "0.75rem" }}>
                <CheckSquare size={36} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", fontWeight: "bold", color: "var(--text-grey)" }}>Total Tasks</span>
                <h3 style={{ fontSize: "1.75rem", color: "var(--navy-blue)", fontWeight: "800", marginTop: "0.1rem" }}>{totalCount}</h3>
              </div>
            </div>

            {/* Completed Tasks Card */}
            <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: 0 }}>
              <div style={{ background: "#e6fffa", color: "#319795", width: "3.5rem", height: "3.5rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", padding: "0.75rem" }}>
                <CheckCircle size={36} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", fontWeight: "bold", color: "var(--text-grey)" }}>Completed</span>
                <h3 style={{ fontSize: "1.75rem", color: "#319795", fontWeight: "800", marginTop: "0.1rem" }}>{completedCount}</h3>
              </div>
            </div>

            {/* Pending Tasks Card */}
            <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: 0 }}>
              <div style={{ background: "#fff5f5", color: "#e53e3e", width: "3.5rem", height: "3.5rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", padding: "0.75rem" }}>
                <Clock size={36} />
              </div>
              <div>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", fontWeight: "bold", color: "var(--text-grey)" }}>Pending</span>
                <h3 style={{ fontSize: "1.75rem", color: "#e53e3e", fontWeight: "800", marginTop: "0.1rem" }}>{pendingCount}</h3>
              </div>
            </div>
          </div>

          {/* Completion Rate visual gauge card */}
          <div className="card" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "2rem", alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: "1.25rem", color: "var(--navy-blue)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <BarChart3 size={20} />
                Completion Analysis
              </h2>
              <p style={{ color: "var(--text-grey)", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                Your current task completion rate is <strong>{completionRate}%</strong>. 
                Keep marking tasks as completed in the dashboard to watch this progress gauge grow!
              </p>
              
              {/* Progress bar */}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-grey)", marginBottom: "0.5rem", fontWeight: "bold" }}>
                <span>Overall Completion Rate</span>
                <span>{completionRate}%</span>
              </div>
              <div style={{ width: "100%", height: "14px", backgroundColor: "var(--border-color)", borderRadius: "9999px", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${completionRate}%`,
                    height: "100%",
                    backgroundColor: "#319795",
                    borderRadius: "9999px",
                    transition: "width 0.4s ease-out"
                  }}
                ></div>
              </div>
            </div>

            {/* Status Breakdown list */}
            <div className="info-box" style={{ margin: 0 }}>
              <h3 style={{ fontSize: "1rem", color: "var(--navy-blue)", marginBottom: "0.75rem", borderBottom: "1px solid #ddd", paddingBottom: "0.5rem" }}>
                Data Summary
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Completed Tasks:</span>
                  <span style={{ fontWeight: "bold", color: "#319795" }}>{completedCount}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Pending Tasks:</span>
                  <span style={{ fontWeight: "bold", color: "#e53e3e" }}>{pendingCount}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Total Saved Tasks:</span>
                  <span style={{ fontWeight: "bold", color: "var(--navy-blue)" }}>{totalCount}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Current Database:</span>
                  <span style={{ fontWeight: "bold", color: "var(--steel-blue)", textTransform: "capitalize" }}>
                    {typeof window !== "undefined" && localStorage.getItem("student-todo-tasks") ? "Local Engine / Firestore" : "Firestore"}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </main>
  );
}
