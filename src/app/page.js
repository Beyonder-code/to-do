import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="container-simple" style={{ marginTop: "1rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "2rem", color: "var(--navy-blue)", fontWeight: "800" }}>To-Do List Dashboard</h1>
        <p style={{ color: "var(--text-grey)", fontSize: "0.95rem" }}>
          Manage your tasks. Add new entries, edit names, search by title, and mark items as complete.
        </p>
      </div>

      {/* Main Todo CRUD Component */}
      <TodoList />
    </main>
  );
}
