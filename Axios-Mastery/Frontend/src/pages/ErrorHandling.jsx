import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import CodeBlock from "../components/CodeBlock";

const errorTypes = ["404", "timeout", "network"];

export default function ErrorHandling() {
  const [log, setLog] = useState([]);

  const trigger = async (type) => {
    try {
      await api.get(`/simulate-error/${type}`);
    } catch (err) {
      const entry = err.response
        ? `${err.response.status}: ${err.response.data?.message || err.message}`
        : `Network/Timeout: ${err.message}`;
      setLog((prev) => [entry, ...prev]);
    }
  };

  return (
    <TopicLayout
      title="Error Handling"
      definition="Axios rejects the promise for any non-2xx response, network failure, or timeout — so a single catch block can handle all of them."
    >
      <Section title="Syntax">
        <CodeBlock
          code={`try {
  const response = await api.get(url);
} catch (error) {
  if (error.response) {
    // server responded with an error status
  } else if (error.request) {
    // request made, no response received
  } else {
    // something else went wrong
  }
}`}
        />
      </Section>

      <Section title="Live Demo — Trigger Real Errors">
        <div className="btn-row">
          {errorTypes.map((type) => (
            <button key={type} className="btn-danger" onClick={() => trigger(type)}>
              Trigger {type} error
            </button>
          ))}
        </div>
        <div className="log-panel">
          {log.length === 0 && <p className="muted">No errors triggered yet.</p>}
          {log.map((entry, i) => (
            <div className="log-entry" key={i}>{entry}</div>
          ))}
        </div>
      </Section>

      <Section title="Best Practices">
        <ul className="bullet-list">
          <li>Always distinguish between <code>error.response</code>, <code>error.request</code>, and everything else.</li>
          <li>Show the user a friendly message — never the raw error object.</li>
          <li>Log the full error server-side for debugging.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
