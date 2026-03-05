"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    const res = await fetch("/api/chatbot", {
      method: "POST",
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setReply(data.reply);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Gen AI Government Bot</h1>

      <input
        type="text"
        placeholder="Ask about government services..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <br /><br />

      <button onClick={sendMessage} style={{ padding: "10px 20px" }}>
        Ask
      </button>

      <p style={{ marginTop: "20px" }}>
        <b>Bot:</b> {reply}
      </p>
    </div>
  );
}