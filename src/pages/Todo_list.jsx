import React, { useEffect, useRef, useState } from "react";
import {
  IconPlus,
  IconTrash,
  IconEdit,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

const Todo_list = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [current, setCurrent] = useState("");

  const contentRef = useRef();

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const completed = todos.filter((todo) => todo.completed).length;
  const pending = todos.length - completed;
  const handleAdd = () => {
    if (!current.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: current,
        date: new Date().toLocaleDateString(),
        completed: false,
      },
    ]);

    setCurrent("");
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id) => {
    const todo = todos.find((todo) => todo.id === id);

    setCurrent(todo.title);

    contentRef.current.focus();

    handleDelete(id);
  };

  return (
    <div className="max-w-5xl mx-auto">


      <div className="mb-8">
        <h1 className="text-4xl font-bold">Todo Manager</h1>

        <p className="text-zinc-400 mt-2">
          Organize your daily tasks efficiently.
        </p>
      </div>


      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">

        <div className="flex gap-4">

          <input
            ref={contentRef}
            type="text"
            placeholder="Add a new task..."
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-5 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transition rounded-xl px-6 py-3 font-semibold"
          >
            <IconPlus size={20} />
            Add
          </button>

        </div>


        <div className="flex gap-4 mt-6">

          <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-5 py-2 rounded-xl">
            Pending : {pending}
          </div>

          <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-5 py-2 rounded-xl">
            Completed : {completed}
          </div>

        </div>
      </div>


      <div className="mt-10 space-y-5">

        {todos.length === 0 ? (
          <div className="bg-zinc-900 border border-dashed border-zinc-700 rounded-2xl p-14 text-center">

            <IconCircleCheckFilled
              size={55}
              className="mx-auto text-zinc-600"
            />

            <h2 className="text-2xl font-semibold mt-5">
              No Todos Yet
            </h2>

            <p className="text-zinc-500 mt-2">
              Create your first task above.
            </p>

          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="bg-zinc-900 border border-zinc-800 hover:border-blue-500 rounded-2xl p-5 shadow-md transition-all hover:-translate-y-1"
            >
              <div className="flex justify-between items-center">

                <div className="flex items-center gap-4 flex-1">

                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo.id)}
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                  />

                  <div>

                    <h2
                      className={`text-xl font-medium break-all ${
                        todo.completed
                          ? "line-through text-zinc-500"
                          : ""
                      }`}
                    >
                      {todo.title}
                    </h2>

                    <p className="text-sm text-zinc-500 mt-1">
                      {todo.date}
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <button
                    onClick={() => handleEdit(todo.id)}
                    className="p-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 transition"
                  >
                    <IconEdit size={20} />
                  </button>

                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="p-3 rounded-xl bg-red-600/20 hover:bg-red-600 transition"
                  >
                    <IconTrash size={20} />
                  </button>

                </div>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
};

export default Todo_list;