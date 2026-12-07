
"use client";

import { useEffect, useState } from "react";

const terminalLines = [
  "Initializing AI environment...",
  "Loading Python libraries...",
  "import torch",
  "import transformers",
  "Loading machine learning model...",
  "Model loaded successfully ✓",
  "Running neural network...",
  "Analyzing data patterns...",
  "Prediction generated ✓",
  "System ready."
];

export default function AITerminal() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      const reset = setTimeout(() => {
        setVisibleLines([]);
        setCurrentLine(0);
      }, 3000);

      return () => clearTimeout(reset);
    }

    const timer = setTimeout(() => {
      setVisibleLines((previous) => [
        ...previous,
        terminalLines[currentLine]
      ]);
      setCurrentLine((previous) => previous + 1);
    }, 850);

    return () => clearTimeout(timer);
  }, [currentLine]);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-cyan-400/20 bg-[#080d18]/95 shadow-2xl shadow-cyan-500/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-2 text-xs text-gray-400">
          siddharth@ai-terminal
        </span>
      </div>

      <div className="min-h-[260px] space-y-3 p-5 font-mono text-xs sm:text-sm">
        <p className="text-cyan-400">
          siddharth@portfolio:~$ ./start-ai.sh
        </p>

        {visibleLines.map((line, index) => (
          <p
            key={`${index}-${line}`}
            className={
              line.includes("✓")
                ? "text-green-400"
                : "text-gray-300"
            }
          >
            <span className="mr-2 text-cyan-500">&gt;</span>
            {line}
          </p>
        ))}

        <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400" />
      </div>
    </div>
  );
}
