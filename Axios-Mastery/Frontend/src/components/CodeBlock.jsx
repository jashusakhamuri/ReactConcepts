import { useState } from "react";

export default function CodeBlock({ language = "javascript", code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be unavailable; fail silently
    }
  };

  const lines = code.replace(/^\n/, "").split("\n");

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-lang">{language}</span>
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre>
        <code>
          {lines.map((line, i) => (
            <div className="code-line" key={i}>
              <span className="line-number">{i + 1}</span>
              <span className="line-text">{line}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
