import NotesBoard from "@/components/NotesBoard";

export default function NotesPage() {
  return (
    <main className="container-simple" style={{ marginTop: "1rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "2rem", color: "var(--navy-blue)", fontWeight: "800" }}>Quick Sticky Notes</h1>
        <p style={{ color: "var(--text-grey)", fontSize: "0.95rem" }}>
          Write down quick reminders, syllabus lists, or references. Notes are color-coded and saved to the database.
        </p>
      </div>

      {/* Sticky Notes Component */}
      <NotesBoard />
    </main>
  );
}
