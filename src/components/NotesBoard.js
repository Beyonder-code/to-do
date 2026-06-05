"use client";

import { useEffect, useState } from "react";
import { Plus, Trash, StickyNote, X } from "lucide-react";
import { dbOps } from "@/utils/firebase.js";

// Custom sticky note color options
const noteColors = [
  { value: "#fff9db", name: "Yellow" },
  { value: "#d0ebff", name: "Blue" },
  { value: "#e2f0d9", name: "Green" },
  { value: "#ffdeeb", name: "Pink" }
];

export default function NotesBoard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState("");
  const [selectedColor, setSelectedColor] = useState("#fff9db");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadNotes = async () => {
    setLoading(true);
    const data = await dbOps.getNotes();
    setNotes(data);
    setLoading(false);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const added = await dbOps.addNote(content.trim(), selectedColor);
    setNotes([added, ...notes]);
    setContent("");
    showToast("Note added successfully!");
  };

  const handleDeleteNote = async (id) => {
    const confirmed = window.confirm("Do you want to delete this note?");
    if (!confirmed) return;

    await dbOps.deleteNote(id);
    setNotes(notes.filter(n => n.id !== id));
    showToast("Note deleted successfully!", "info");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Dynamic Toast Alert popup */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} style={{ border: "none", background: "none", color: "inherit", cursor: "pointer" }}>
            <X size={14} />
          </button>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "2rem", alignItems: "start" }}>
        
        {/* Left Column: Create Note Card */}
        <div className="card">
          <h2 style={{ fontSize: "1.2rem", color: "var(--navy-blue)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <StickyNote size={20} />
            Create Sticky Note
          </h2>

          <form onSubmit={handleAddNote} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <textarea
              required
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Type your notes or reminders here..."
              className="input-field"
              style={{ resize: "none", padding: "0.75rem" }}
            ></textarea>

            {/* Note Color Selector */}
            <div>
              <label style={{ fontSize: "0.8rem", fontWeight: "bold", textTransform: "uppercase", color: "var(--text-grey)", display: "block", marginBottom: "0.5rem" }}>
                Select Color:
              </label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {noteColors.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      backgroundColor: color.value,
                      border: selectedColor === color.value ? "3px stroke var(--navy-blue)" : "1px solid #ccc",
                      boxShadow: selectedColor === color.value ? "0 0 0 2px var(--steel-blue)" : "none",
                      cursor: "pointer",
                      transition: "transform 0.1s ease"
                    }}
                    title={color.name}
                  ></button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem", width: "100%" }}>
              <Plus size={16} /> Save Sticky Note
            </button>
          </form>
        </div>

        {/* Right Column: Notes Board Grid */}
        <div>
          {loading ? (
            <div className="card text-center" style={{ padding: "3rem" }}>
              <p style={{ color: "var(--text-grey)" }}>Loading sticky notes...</p>
            </div>
          ) : notes.length === 0 ? (
            <div className="card text-center" style={{ padding: "4rem 2rem", borderStyle: "dashed" }}>
              <StickyNote size={40} style={{ color: "var(--text-grey)", opacity: 0.5, marginBottom: "1rem" }} />
              <p style={{ fontWeight: 600, color: "var(--text-grey)" }}>Notes Board is empty.</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-grey)" }}>Create a sticky note on the left to pin reminders here.</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="note-card"
                  style={{ backgroundColor: note.color }}
                >
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="note-delete-btn"
                    title="Delete Note"
                    aria-label="Delete note"
                  >
                    <X size={16} />
                  </button>
                  <p className="note-content">{note.content}</p>
                  <span className="note-date">
                    {new Date(note.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
