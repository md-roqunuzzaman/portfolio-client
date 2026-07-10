import { useEffect, useState } from "react";
import { profile } from "../data/portfolioData";

const LINES = [
  `const developer = {`,
  `  name: "${profile.name}",`,
  `  role: "${profile.designation}",`,
  `  stack: ["React", "Node.js", "Prisma"],`,
  `  focus: "clean APIs, fast UI",`,
  `  available: true,`,
  `};`,
];

export default function TerminalCard() {
  const [shown, setShown] = useState([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= LINES.length) return;
    const current = LINES[lineIdx];
    if (charIdx <= current.length) {
      const t = setTimeout(() => {
        setShown((prev) => {
          const next = [...prev];
          next[lineIdx] = current.slice(0, charIdx);
          return next;
        });
        setCharIdx((c) => c + 1);
      }, 18);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 120);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx]);

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface-2">
        <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-teal/70" />
        <span className="ml-3 font-mono text-xs text-muted">about-me.js</span>
      </div>
      <pre className="font-mono text-[13px] leading-6 p-5 min-h-[190px] text-teal/90 whitespace-pre-wrap">
        {shown.map((l, i) => (
          <div key={i}>
            <span className="text-muted/60 select-none">{String(i + 1).padStart(2, "0")} </span>
            {l}
          </div>
        ))}
        <span className="inline-block w-2 h-4 bg-teal animate-pulse align-middle" />
      </pre>
    </div>
  );
}
