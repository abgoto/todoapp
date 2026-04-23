"use client";

import { useState, useRef, useEffect } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "todos";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTodos(loadTodos());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveTodos(todos);
  }, [todos, mounted]);

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setInput("");
    inputRef.current?.focus();
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Header */}
      <div className="w-full max-w-md mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-stone-800">
          Todo
        </h1>
        {mounted && todos.length > 0 && (
          <p className="mt-1 text-sm text-stone-400">
            {remaining > 0 ? `残り ${remaining} 件` : "すべて完了！"}
          </p>
        )}
      </div>

      {/* Input */}
      <div className="w-full max-w-md mb-8">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-700 placeholder-stone-300 outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition"
          />
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="bg-stone-800 text-white rounded-xl px-5 py-3 text-sm font-medium hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            追加
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="w-full max-w-md space-y-2">
        {!mounted ? null : todos.length === 0 ? (
          <div className="text-center py-16 text-stone-300 text-sm select-none">
            タスクがありません
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-3 bg-white border rounded-xl px-4 py-3 group transition ${
                todo.done ? "border-stone-100 opacity-60" : "border-stone-200"
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTodo(todo.id)}
                aria-label={todo.done ? "未完了にする" : "完了にする"}
                className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                  todo.done
                    ? "bg-stone-800 border-stone-800"
                    : "border-stone-300 hover:border-stone-500"
                }`}
              >
                {todo.done && (
                  <svg
                    className="w-3 h-3 text-white"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              {/* Text */}
              <span
                className={`flex-1 text-sm leading-relaxed ${
                  todo.done
                    ? "line-through text-stone-400"
                    : "text-stone-700"
                }`}
              >
                {todo.text}
              </span>

              {/* Delete */}
              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label="削除"
                className="opacity-0 group-hover:opacity-100 flex-shrink-0 text-stone-300 hover:text-red-400 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 4l8 8M12 4l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Clear completed */}
      {mounted && todos.some((t) => t.done) && (
        <div className="w-full max-w-md mt-6 flex justify-end">
          <button
            onClick={() => setTodos((prev) => prev.filter((t) => !t.done))}
            className="text-xs text-stone-400 hover:text-stone-600 transition"
          >
            完了済みを削除
          </button>
        </div>
      )}
    </main>
  );
}
