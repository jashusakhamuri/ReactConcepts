import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";

export default function CrudDemo() {
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("id");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", department: "", salary: "" });

  const loadEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/employees", {
        params: { search, sort, order, page, limit },
      });
      setEmployees(response.data.data);
      setTotal(response.data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, sort, order, page]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/employees", { ...form, salary: Number(form.salary) });
      setForm({ name: "", department: "", salary: "" });
      loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/employees/${id}`);
      loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleSort = (field) => {
    if (sort === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(field);
      setOrder("asc");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <TopicLayout
      title="Live CRUD Demo"
      definition="A fully working employee directory — every action below fires a real Axios request through Backend B to Backend A."
    >
      <Section title="Add Employee">
        <form className="demo-form" onSubmit={handleAdd}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <input
            placeholder="Salary"
            type="number"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
            required
          />
          <button className="btn-primary" type="submit">+ Add Employee</button>
        </form>
      </Section>

      <Section title="Search & Filter">
        <input
          className="search-input"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </Section>

      <Section title={`Employees (${total} total)`}>
        {error && <p className="error-text">Error: {error}</p>}
        {loading ? (
          <div className="skeleton-list">
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
          </div>
        ) : (
          <>
            <table className="data-table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort("id")} className="sortable">ID</th>
                  <th onClick={() => toggleSort("name")} className="sortable">Name</th>
                  <th onClick={() => toggleSort("department")} className="sortable">Department</th>
                  <th onClick={() => toggleSort("salary")} className="sortable">Salary</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>${emp.salary.toLocaleString()}</td>
                    <td>
                      <button className="btn-danger-sm" onClick={() => handleDelete(emp.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pagination">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                Prev
              </button>
              <span>Page {page} of {totalPages}</span>
              <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                Next
              </button>
            </div>
          </>
        )}
      </Section>
    </TopicLayout>
  );
}
