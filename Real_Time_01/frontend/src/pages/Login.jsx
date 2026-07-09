// Two tabs: Admin login (username+password) and Employee login (email+password).
// Demonstrates a plain Axios POST — this is Module 1 in action.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [mode, setMode] = useState("admin"); // 'admin' | 'employee'
  const [identifier, setIdentifier] = useState(""); // username or email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "admin" ? "/auth/admin/login" : "/auth/employee/login";
      const body =
        mode === "admin"
          ? { username: identifier, password }
          : { email: identifier, password };

      // ---- Axios POST request ----
      const { data } = await api.post(endpoint, body);

      login(data.token, data.user);
      navigate(mode === "admin" ? "/admin" : "/employee");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="center-screen">
      <div className="card login-card">
        <h1>Real-Time Enterprise Employee Portal</h1>
        <div className="tabs">
          <button className={mode === "admin" ? "tab active" : "tab"} onClick={() => setMode("admin")}>
            Admin
          </button>
          <button className={mode === "employee" ? "tab active" : "tab"} onClick={() => setMode("employee")}>
            Employee
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>{mode === "admin" ? "Username" : "Email"}</label>
          <input value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />

          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
