import { useState, useEffect } from "react";

const HABITS = ["Read", "Exercise", "Write"];

export default function App() {
  const [log, setLog] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("pulse-log");
    if (saved) setLog(JSON.parse(saved));
  }, []);

  function toggle(habit) {
    const today = new Date().toISOString().slice(0, 10);
    const key = `${habit}:${today}`;
    const next = { ...log, [key]: !log[key] };
    setLog(next);
    localStorage.setItem("pulse-log", JSON.stringify(next));
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Pulse</h1>
      {HABITS.map((h) => {
        const today = new Date().toISOString().slice(0, 10);
        const done = log[`${h}:${today}`];
        return (
          <button
            key={h}
            onClick={() => toggle(h)}
            className={`block w-full p-3 mb-2 rounded ${
              done ? "bg-green-500 text-white" : "bg-gray-100"
            }`}
          >
            {h} {done ? "✓" : ""}
          </button>
        );
      })}
    </div>
  );
}
