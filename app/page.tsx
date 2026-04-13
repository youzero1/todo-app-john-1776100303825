'use client';

import { useState } from 'react';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const addTodo = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInputValue('');
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="flex flex-col items-center py-16 px-4 min-h-screen">
      <div className="w-full max-w-md">
        <h1 className="text-5xl font-thin text-center text-indigo-400 tracking-widest uppercase mb-10">
          todos
        </h1>

        {/* Input */}
        <div className="flex bg-white shadow-md rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === 'Enter') addTodo();
            }}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-4 text-gray-700 placeholder-gray-400 outline-none text-lg"
          />
          <button
            onClick={addTodo}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 text-2xl font-light transition-colors"
          >
            +
          </button>
        </div>

        {/* Todo List */}
        {todos.length > 0 && (
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <ul>
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center px-4 py-4 border-b border-gray-100 last:border-b-0 group"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-colors ${
                      todo.completed
                        ? 'bg-green-400 border-green-400'
                        : 'border-gray-300 hover:border-indigo-400'
                    }`}
                  >
                    {todo.completed && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`flex-1 text-base ${
                      todo.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-700'
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity ml-2 text-xl leading-none"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 text-sm text-gray-500">
              <span>{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
              <div className="flex gap-1">
                {(['all', 'active', 'completed'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2 py-1 rounded capitalize ${
                      filter === f
                        ? 'border border-indigo-400 text-indigo-500'
                        : 'hover:text-gray-700'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                onClick={clearCompleted}
                className="hover:text-gray-700 transition-colors"
              >
                Clear completed
              </button>
            </div>
          </div>
        )}

        {todos.length === 0 && (
          <div className="text-center text-gray-400 mt-10 text-sm">
            No todos yet. Add one above!
          </div>
        )}
      </div>
    </main>
  );
}
