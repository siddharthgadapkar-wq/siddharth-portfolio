
"use client";

import { useState } from "react";

export default function RobotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! 👋 I'm Siddharth's AI assistant. Ask me about his skills, projects or experience!"
    }
  ]);

  const quickQuestions = [
    "Tell me about Siddharth",
    "What projects has he built?",
    "What are his technical skills?"
  ];

  async function sendMessage(question = input) {
    const text = question.trim();

    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: text })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply }
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry! I couldn't connect to my AI brain. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">

      {isOpen && (
        <div className="mb-4 w-[320px] overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0b1220] shadow-2xl">

          <div className="flex items-center justify-between bg-cyan-500/10 p-4">
            <div>
              <h3 className="font-semibold text-white">
                AI Portfolio Assistant
              </h3>
              <p className="text-xs text-cyan-400">
                Powered by local AI
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400"
            >
              ✕
            </button>
          </div>

          <div className="h-72 space-y-3 overflow-y-auto p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] rounded-xl p-3 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-cyan-500 text-white"
                    : "bg-white/10 text-gray-200"
                }`}
              >
                {message.text}
              </div>
            ))}

            {loading && (
              <p className="text-xs text-cyan-400 animate-pulse">
                Robot is thinking...
              </p>
            )}

            {messages.length === 1 && (
              <div className="space-y-2">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => sendMessage(question)}
                    disabled={loading}
                    className="block w-full rounded-lg border border-cyan-400/20 p-2 text-left text-xs text-cyan-300 hover:bg-cyan-400/10"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask something..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-2 text-sm text-white outline-none"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-cyan-500 px-3 text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>

        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-[#0b1220] text-3xl shadow-xl shadow-cyan-500/20 transition hover:scale-110"
        aria-label="Open AI assistant"
      >
        🤖
      </button>

    </div>
  );
}
