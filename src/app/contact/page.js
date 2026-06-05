"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMsg("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main className="container-simple" style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <div className="card">
        <h1 style={{ fontSize: "2rem", color: "var(--navy-blue)", marginBottom: "1rem" }}>
          Contact & Support
        </h1>
        <p style={{ color: "var(--text-grey)", marginBottom: "2rem" }}>
          Have feedback or questions about the application? Please submit a message using the form below.
        </p>

        <form onSubmit={handleSendMessage} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <label style={{ fontSize: "0.8rem", fontWeight: "bold", textTransform: "uppercase", color: "var(--text-grey)" }}>Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="input-field"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <label style={{ fontSize: "0.8rem", fontWeight: "bold", textTransform: "uppercase", color: "var(--text-grey)" }}>Your Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="input-field"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <label style={{ fontSize: "0.8rem", fontWeight: "bold", textTransform: "uppercase", color: "var(--text-grey)" }}>Message</label>
            <textarea
              required
              rows="5"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Write your message here..."
              className="input-field"
              style={{ resize: "vertical" }}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: "0.75rem", width: "100%", display: "block" }}>
            Submit Message
          </button>
          
          {submitted && (
            <p style={{ color: "green", fontSize: "0.95rem", marginTop: "0.5rem", textAlign: "center", fontWeight: "bold" }}>
              ✓ Message submitted successfully (local state)!
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
