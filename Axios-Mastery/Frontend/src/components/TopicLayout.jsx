export default function TopicLayout({ title, definition, children }) {
  return (
    <div className="topic-page">
      <h1 className="topic-title">{title}</h1>
      {definition && <p className="topic-definition">{definition}</p>}
      {children}
    </div>
  );
}
