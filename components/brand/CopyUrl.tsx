"use client";

import { useState } from "react";

/** One copyable value (a URL, hex code or CSS token) with a Copy button. */
export function CopyUrl({ value, label, href }: { value: string; label?: string; href?: string }) {
  // Show the short path; the full absolute URL is what gets copied.
  const shown = value.replace(/^https:\/\/homeloanagents\.com/, "");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="bk-copy">
      {label ? <span className="bk-copy-label">{label}</span> : null}
      {href ? (
        <a className="bk-copy-value" href={href} target="_blank" rel="noopener" title={value}>
          {shown}
        </a>
      ) : (
        <code className="bk-copy-value">{value}</code>
      )}
      <button type="button" className="bk-copy-btn" onClick={copy} aria-label={`Copy ${value}`}>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
