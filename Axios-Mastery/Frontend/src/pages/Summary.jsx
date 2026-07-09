import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";

export default function Summary() {
  return (
    <TopicLayout title="Summary" definition="What this project taught you, end to end.">
      <Section title="What you built">
        <ul className="bullet-list">
          <li><strong>Backend A</strong> — an Express data service with a JSON "database" and full CRUD REST APIs.</li>
          <li><strong>Backend B</strong> — an API Gateway that uses Axios server-side to call Backend A, proving Axios isn't just a frontend tool.</li>
          <li><strong>React Frontend</strong> — a documentation-style app that teaches every Axios concept using this project's own code.</li>
        </ul>
      </Section>

      <Section title="Concepts covered">
        <ul className="bullet-list">
          <li>GET, POST, PUT, PATCH, DELETE requests</li>
          <li>Axios instances (axios.create)</li>
          <li>Request & response interceptors</li>
          <li>Centralised error handling (response, request, and other errors)</li>
          <li>Loading states & skeleton UI</li>
          <li>Search, sorting, filtering, and pagination via query params</li>
          <li>Server-to-server Axios usage (Backend B → Backend A)</li>
        </ul>
      </Section>

      <Section title="Where to go next">
        <ul className="bullet-list">
          <li>Add real authentication (JWT) and attach the token in the request interceptor.</li>
          <li>Add file upload/download with multipart form data and Blob responses.</li>
          <li>Swap the JSON file in Backend A for a real database (MongoDB / PostgreSQL).</li>
          <li>Add AbortController-based request cancellation to the search box.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
