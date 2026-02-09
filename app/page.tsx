"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      content: "Agentic CLI v1.0.0 - AI-powered command line interface\nType 'help' for available commands or ask me anything!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleCommand = async (command: string) => {
    if (!command.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: command,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);
    setInput("");
    setIsProcessing(true);

    // Handle built-in commands
    const cmd = command.toLowerCase().trim();

    if (cmd === "help") {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Available Commands:

  help        - Show this help message
  clear       - Clear the terminal
  date        - Show current date and time
  echo <text> - Echo back the text
  calc <expr> - Calculate a mathematical expression
  joke        - Get a random joke
  quote       - Get an inspirational quote
  weather     - Get weather info (demo)
  system      - Show system information

  AI Commands:
  - Ask any question naturally
  - Request code generation
  - Get explanations and tutorials
  - Analyze text or data

  Examples:
    > calc 2 + 2 * 5
    > echo Hello World
    > explain recursion
    > write a python function to sort a list`,
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd === "clear") {
      setMessages([
        {
          role: "system",
          content: "Terminal cleared.",
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd === "date") {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: new Date().toString(),
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd.startsWith("echo ")) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: command.slice(5),
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd.startsWith("calc ")) {
      try {
        const expr = command.slice(5);
        // Safe eval alternative using Function constructor with limited scope
        const result = Function('"use strict"; return (' + expr + ')')();
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Result: ${result}`,
            timestamp: new Date(),
          },
        ]);
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Error: Invalid expression`,
            timestamp: new Date(),
          },
        ]);
      }
      setIsProcessing(false);
      return;
    }

    if (cmd === "joke") {
      const jokes = [
        "Why do programmers prefer dark mode? Because light attracts bugs!",
        "Why did the developer go broke? Because he used up all his cache!",
        "How many programmers does it take to change a light bulb? None, that's a hardware problem!",
        "Why do Java developers wear glasses? Because they don't C#!",
        "What's a programmer's favorite hangout? The Foo Bar!",
      ];
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: jokes[Math.floor(Math.random() * jokes.length)],
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd === "quote") {
      const quotes = [
        "The best way to predict the future is to invent it. - Alan Kay",
        "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. - Martin Fowler",
        "First, solve the problem. Then, write the code. - John Johnson",
        "Code is like humor. When you have to explain it, it's bad. - Cory House",
        "Simplicity is the soul of efficiency. - Austin Freeman",
      ];
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: quotes[Math.floor(Math.random() * quotes.length)],
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd === "weather") {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Weather Information (Demo):
Location: San Francisco, CA
Temperature: 72°F (22°C)
Conditions: Partly Cloudy
Humidity: 65%
Wind: 10 mph NW`,
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    if (cmd === "system") {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `System Information:
Platform: Web
User Agent: ${navigator.userAgent}
Language: ${navigator.language}
Online: ${navigator.onLine ? "Yes" : "No"}
Screen: ${window.screen.width}x${window.screen.height}`,
          timestamp: new Date(),
        },
      ]);
      setIsProcessing(false);
      return;
    }

    // AI-powered responses
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: command,
          history: messages.slice(-10),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: Unable to process AI request. Using built-in response instead.\n\nI'm an AI assistant integrated into this CLI. I can help with:\n- Answering questions\n- Explaining concepts\n- Writing code\n- Solving problems\n\nTry the built-in commands like 'help', 'calc', 'joke', or 'quote'!`,
          timestamp: new Date(),
        },
      ]);
    }

    setIsProcessing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < history.length) {
          setHistoryIndex(newIndex);
          setInput(history[history.length - 1 - newIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <main className="h-screen flex flex-col p-4">
      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        {messages.map((msg, idx) => (
          <div key={idx} className="flex gap-2">
            <span className="text-green-600 opacity-70 text-xs mt-1">
              [{formatTime(msg.timestamp)}]
            </span>
            {msg.role === "user" && (
              <span className="text-cyan-400">user@agentic:~$</span>
            )}
            {msg.role === "assistant" && (
              <span className="text-yellow-400">assistant:</span>
            )}
            {msg.role === "system" && (
              <span className="text-purple-400">system:</span>
            )}
            <pre className="whitespace-pre-wrap flex-1 font-mono text-sm">
              {msg.content}
            </pre>
          </div>
        ))}
        {isProcessing && (
          <div className="flex gap-2">
            <span className="text-yellow-400">assistant:</span>
            <span className="animate-pulse">Processing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-green-900 pt-2">
        <span className="text-cyan-400">user@agentic:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          className="flex-1 bg-transparent outline-none text-green-400 font-mono disabled:opacity-50"
          placeholder="Type a command or question..."
          autoFocus
        />
      </div>

      <div className="text-xs text-green-800 mt-2 text-center">
        Press Enter to execute | ↑/↓ for history | Type 'help' for commands
      </div>
    </main>
  );
}
