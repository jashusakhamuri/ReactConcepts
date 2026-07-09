import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import ChatPanel from "../components/ChatPanel";
import EventLog from "../components/EventLog";

export default function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const socket = useSocket();
  const [profile, setProfile] = useState(null);
  const [toast, setToast] = useState(null);
  const [adminId, setAdminId] = useState(null); // the admin we're chatting with

  useEffect(() => {
    api.get("/employees/me").then(({ data }) => setProfile(data));
  }, []);

  useEffect(() => {
    if (!socket) return;
    function onPing(msg) {
      setAdminId(msg.sender_id); // open the thread with whoever pinged us
      setToast(`New ping: "${msg.message}"`);
      setTimeout(() => setToast(null), 4000);
    }
    socket.on("ping:received", onPing);
    return () => socket.off("ping:received", onPing);
  }, [socket]);

  if (!profile) return <div className="center-screen">Loading...</div>;

  return (
    <div className="dashboard">
      <header className="topbar">
        <h2>My Portal — {profile.name}</h2>
        <button className="btn" onClick={logout}>Logout</button>
      </header>

      {toast && <div className="toast">{toast}</div>}

      <div className="grid">
        <section className="card">
          <h3>My Profile</h3>
          <p><strong>Employee ID:</strong> {profile.employee_id}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Department:</strong> {profile.department}</p>
          <p><strong>Status:</strong> {profile.status}</p>
          <p><strong>Last login:</strong> {profile.last_login ? new Date(profile.last_login).toLocaleString() : "—"}</p>
        </section>

        <section className="card">
          {adminId ? (
            <ChatPanel otherId={adminId} otherLabel="Admin" />
          ) : (
            <div className="empty-state">No pings yet. When admin sends you one, it'll open here instantly.</div>
          )}
        </section>

        <section className="card">
          <EventLog />
        </section>
      </div>
    </div>
  );
}
