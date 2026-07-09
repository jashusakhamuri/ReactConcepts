import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import PresenceDot from "../components/PresenceDot";
import ChatPanel from "../components/ChatPanel";
import EventLog from "../components/EventLog";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const socket = useSocket();
  const [employees, setEmployees] = useState([]);
  const [cacheSource, setCacheSource] = useState(""); // 'redis-cache' or 'postgres'
  const [online, setOnline] = useState({}); // { "employee:5": true }
  const [selected, setSelected] = useState(null); // employee currently chatting with
  const [form, setForm] = useState({ employeeId: "", name: "", email: "", password: "", department: "", salary: "" });

  async function loadEmployees() {
    // ---- Module 6: Redis cache in action ----
    // First call: source = "postgres" (cache miss). Reload within 60s:
    // source = "redis-cache" (cache hit). Add/delete/status-change invalidates it.
    const { data } = await api.get("/employees");
    setEmployees(data.data);
    setCacheSource(data.source);
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    if (!socket) return;
    function onPresence({ key, online: isOnline }) {
      setOnline((prev) => ({ ...prev, [key]: isOnline }));
    }
    function onStatusChanged() {
      loadEmployees(); // status changed elsewhere -> refresh (will hit fresh Postgres data)
    }
    socket.on("presence:update", onPresence);
    socket.on("status:changed", onStatusChanged);
    return () => {
      socket.off("presence:update", onPresence);
      socket.off("status:changed", onStatusChanged);
    };
  }, [socket]);

  async function addEmployee(e) {
    e.preventDefault();
    await api.post("/employees", { ...form, salary: Number(form.salary) || null });
    setForm({ employeeId: "", name: "", email: "", password: "", department: "", salary: "" });
    loadEmployees();
  }

  async function deleteEmployee(id) {
    if (!confirm("Delete this employee?")) return;
    await api.delete(`/employees/${id}`);
    loadEmployees();
  }

  async function changeStatus(id, status) {
    await api.patch(`/employees/${id}/status`, { status });
    loadEmployees();
  }

  return (
    <div className="dashboard">
      <header className="topbar">
        <h2>Admin Dashboard — {user.username}</h2>
        <button className="btn" onClick={logout}>Logout</button>
      </header>

      <div className="grid">
        <section className="card">
          <div className="card-title-row">
            <h3>Employees</h3>
            <span className={`badge ${cacheSource === "redis-cache" ? "badge-hit" : "badge-miss"}`}>
              {cacheSource === "redis-cache" ? "Redis cache HIT" : "Postgres (cache MISS)"}
            </span>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th></th><th>ID</th><th>Name</th><th>Dept</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td><PresenceDot online={!!online[`employee:${emp.id}`]} /></td>
                  <td>{emp.employee_id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>
                    <select value={emp.status} onChange={(e) => changeStatus(emp.id, e.target.value)}>
                      <option value="active">active</option>
                      <option value="inactive">inactive</option>
                      <option value="on-leave">on-leave</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn small" onClick={() => setSelected(emp)}>Ping</button>
                    <button className="btn small danger" onClick={() => deleteEmployee(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h4>Add Employee</h4>
          <form className="inline-form" onSubmit={addEmployee}>
            <input placeholder="Employee ID (EMP004)" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required />
            <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <input placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            <input placeholder="Salary" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            <button className="btn primary" type="submit">Add</button>
          </form>
        </section>

        <section className="card">
          {selected ? (
            <ChatPanel otherId={selected.id} otherLabel={selected.name} />
          ) : (
            <div className="empty-state">Click "Ping" on an employee to start a conversation.</div>
          )}
        </section>

        <section className="card">
          <EventLog />
        </section>
      </div>
    </div>
  );
}
