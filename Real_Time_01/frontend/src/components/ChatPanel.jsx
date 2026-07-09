// Reusable ping/reply chat panel — used by BOTH the admin (pinging an
// employee) and the employee (replying to admin). This is the component
// that ties Axios (loading history) + WebSocket (live send/receive) together.
import { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";

export default function ChatPanel({ otherId, otherLabel }) {
  const { user } = useAuth();
  const socket = useSocket();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  // 1) Load history once with Axios (a normal HTTP GET)
  useEffect(() => {
    if (!otherId) return;
    api.get(`/messages/thread/${otherId}`).then(({ data }) => setMessages(data));
  }, [otherId]);

  // 2) Listen for live events pushed over the socket — no polling needed
  useEffect(() => {
    if (!socket) return;

    function onPingReceived(msg) {
      if (msg.sender_id === Number(otherId) || msg.receiver_id === Number(otherId)) {
        setMessages((prev) => [...prev, msg]);
      }
    }
    function onReply(msg) {
      if (msg.sender_id === Number(otherId) || msg.receiver_id === Number(otherId)) {
        setMessages((prev) => [...prev, msg]);
      }
    }
    function onSent(msg) {
      setMessages((prev) => [...prev, msg]);
    }

    socket.on("ping:received", onPingReceived);
    socket.on("ping:reply", onReply);
    socket.on("ping:sent", onSent);
    socket.on("reply:sent", onSent);

    return () => {
      socket.off("ping:received", onPingReceived);
      socket.off("ping:reply", onReply);
      socket.off("ping:sent", onSent);
      socket.off("reply:sent", onSent);
    };
  }, [socket, otherId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    if (!draft.trim() || !socket) return;

    if (user.role === "admin") {
      socket.emit("admin:ping", { employeeId: otherId, message: draft });
    } else {
      // Employee replies to the most recent message in this thread that
      // originated from the admin (simplest correct choice for a 1:1 thread).
      const parent = [...messages].reverse().find((m) => m.sender_type === "admin");
      if (!parent) return; // nothing to reply to yet
      socket.emit("employee:reply", { parentMessageId: parent.id, message: draft });
    }
    setDraft("");
  }

  return (
    <div className="chat-panel">
      <div className="chat-header">Conversation with {otherLabel}</div>
      <div className="chat-messages">
        {messages.map((m) => (
          <div key={m.id} className={`bubble ${m.sender_type === user.role ? "mine" : "theirs"}`}>
            <div className="bubble-meta">{m.sender_type}</div>
            <div>{m.message}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={user.role === "admin" ? "Send a ping..." : "Type a reply..."}
        />
        <button className="btn primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}
