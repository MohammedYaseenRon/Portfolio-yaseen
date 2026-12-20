"use client";

import { useState } from "react";
import { Check, Copy, GitBranch } from "lucide-react";

const files = {
  profile: {
    name: "Yaseen Ron",
    role: "Junior Software Engineer",
    company: "Leah AI",
    location: "India",
    focus: ["Frontend", "Backend"],
  },
  stack: {
    languages: ["TypeScript", "Java"],
    web: ["React", "Next.js"],
    server: ["Node.js", "Express"],
    data: ["PostgreSQL", "MongoDB"],
    tools: ["Git", "Docker", "AWS"],
  },
};

type FileName = keyof typeof files;

export default function CodeWindow() {
  const [file, setFile] = useState<FileName>("profile");
  const [notice, setNotice] = useState("");
  const rows = Object.entries(files[file]).map(([key, value]) => ({
    key,
    value: JSON.stringify(value).replaceAll('","', '", "'),
  }));
  const source = [
    "export const " + file + " = {",
    ...rows.map(row => "  " + row.key + ": " + row.value + ","),
    "};",
  ].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setNotice("Copied");
    } catch {
      setNotice("Select code to copy");
    }
    setTimeout(() => setNotice(""), 2200);
  }

  return (
    <div className="codeStage">
      <div className="editor">
        <div className="files">
          <span className="lights" aria-hidden="true"><i/><i/><i/></span>
          {(["profile", "stack"] as const).map(name => (
            <button key={name} aria-pressed={name === file} onClick={() => { setFile(name); setNotice(""); }}>
              <b>TS</b>{name}.ts
            </button>
          ))}
          <button aria-label="Copy code" title="Copy code" onClick={copy}>
            {notice === "Copied" ? <Check size={17}/> : <Copy size={17}/>}
          </button>
        </div>
        <pre aria-label={file + ".ts"}><code>
          <span><em>export const</em> <b>{file}</b> = {"{"}</span>
          {rows.map(row => (
            <span key={row.key}>{"  "}{row.key}: <strong>{row.value}</strong>,</span>
          ))}
          <span>{"};"}<i/></span>
        </code></pre>
        <div className="editorFoot">
          <GitBranch size={15}/> main
          <span role="status">{notice || "TypeScript"}</span>
        </div>
      </div>
    </div>
  );
}
