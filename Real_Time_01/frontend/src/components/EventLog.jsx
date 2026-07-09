// A tiny "Socket Monitor" — logs every real-time event as it arrives so
// you can SEE the WebSocket traffic happening, not just its side effects.
import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";

const WATCHED_EVENTS = ["presence:update", "status:changed", "ping:received", "ping:reply", "notification:new"];

export default function EventLog() {
  const socket = useSocket();
  const [log, setLog] = useState([]);

  useEffect(() => {
    if (!socket) return;

    const handlers = {};
    WATCHED_EVENTS.forEach((event) => {
      const handler = (payload) => {
        setLog((prev) => [{ event, payload, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 30));
      };
      handlers[event] = handler;
      socket.on(event, handler);
    });

    return () => {
      WATCHED_EVENTS.forEach((event) => socket.off(event, handlers[event]));
    };
  }, [socket]);

  return (
    <div className="event-log">
      <div className="chat-header">Live Socket Events</div>
      <div className="event-log-body">
        {log.length === 0 && <p className="muted">Waiting for events...</p>}
        {log.map((item, i) => (
          <div key={i} className="event-row">
            <span className="event-time">{item.time}</span>
            <span className="event-name">{item.event}</span>
            <span className="event-payload">{JSON.stringify(item.payload)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
