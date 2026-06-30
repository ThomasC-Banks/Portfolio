"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

type Line = {
  kind: "cmd" | "out";
  text: string;
};

const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "Thomas Cordé — Fullstack & Robotique" },
  { kind: "cmd", text: "cat stack.txt" },
  { kind: "out", text: "💻 Next.js · NestJS · TypeScript" },
  { kind: "out", text: "🤖 C++ · Arduino · ESP32" },
  { kind: "cmd", text: "ls projets/" },
  { kind: "out", text: "trello  etnaflix  doc-api" },
  { kind: "out", text: "araignee  voiture  radar" },
  { kind: "cmd", text: 'echo "En recherche d\'alternance"' },
  { kind: "out", text: "En recherche d'alternance · 2 ans" },
];

const PROMPT = "thomas@portfolio:~$";

export const TerminalWindow = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setLineIndex(LINES.length);
      setDone(true);
      return;
    }

    let line = 0;
    let char = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (line >= LINES.length) {
        setDone(true);
        return;
      }
      const current = LINES[line];
      if (char < current.text.length) {
        char += 1;
        setCharCount(char);
        timer = setTimeout(tick, current.kind === "cmd" ? 45 : 12);
      } else {
        line += 1;
        char = 0;
        setLineIndex(line);
        setCharCount(0);
        timer = setTimeout(tick, current.kind === "cmd" ? 300 : 110);
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="w-full max-w-[480px] rounded-xl border border-[#7042f88b] bg-[rgba(3,0,20,0.7)] shadow-2xl shadow-[#2A0E61]/40 backdrop-blur-md overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#7042f85e] bg-[rgba(112,66,248,0.08)]">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-3 text-[12px] text-gray-400 font-mono">
          thomas@portfolio — bash
        </span>
      </div>

      <div className="p-5 font-mono text-[12px] sm:text-[13.5px] leading-relaxed min-h-[280px]">
        {LINES.map((line, i) => {
          if (i > lineIndex) return null;
          const isTyping = i === lineIndex && !done;
          const shown = isTyping ? line.text.slice(0, charCount) : line.text;

          return (
            <div key={i} className="whitespace-pre-wrap break-words">
              {line.kind === "cmd" ? (
                <span>
                  <span className="text-[#b49bff]">{PROMPT}</span>{" "}
                  <span className="text-cyan-400">{shown}</span>
                </span>
              ) : (
                <span className="text-gray-300">{shown}</span>
              )}
              {isTyping && <span className="terminal-cursor">▮</span>}
            </div>
          );
        })}

        {done && (
          <div className="whitespace-pre-wrap">
            <span className="text-[#b49bff]">{PROMPT}</span>{" "}
            <span className="terminal-cursor text-cyan-400">▮</span>
          </div>
        )}
      </div>

      <style jsx>{`
        .terminal-cursor {
          display: inline-block;
          margin-left: 1px;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .terminal-cursor {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};
