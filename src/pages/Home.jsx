import React, { useMemo } from "react";
import {
  IconNotes,
  IconCheckbox,
  IconCalculator,
  IconCalendarEvent,
  IconArrowRight,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

const Home = () => {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const subjects = JSON.parse(localStorage.getItem("subject")) || [];
  const holidays = JSON.parse(localStorage.getItem("holidays")) || [];

  const completed = todos.filter((todo) => todo.completed).length;
  const pending = todos.length - completed;

  const sgpa = useMemo(() => {
    if (subjects.length === 0) return "0.00";

    let totalCredits = 0;
    let points = 0;

    subjects.forEach((sub) => {
      totalCredits += Number(sub.credit);
      points += Number(sub.credit) * Number(sub.achieved);
    });

    return (points / totalCredits).toFixed(2);
  }, [subjects]);

  return (
    <div className="space-y-8">

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8">

        <h1 className="text-4xl font-bold">
          Welcome to EduHub 👋
        </h1>

        <p className="mt-3 text-blue-100 text-lg">
          Manage your notes, todos, academics and semester progress in one
          place.
        </p>

      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <IconNotes size={34} className="text-blue-500 mb-4" />

          <p className="text-zinc-400">
            Notes
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {notes.length}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <IconCheckbox size={34} className="text-green-500 mb-4" />

          <p className="text-zinc-400">
            Pending Todos
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {pending}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <IconCalculator size={34} className="text-yellow-500 mb-4" />

          <p className="text-zinc-400">
            Current SGPA
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {sgpa}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <IconCalendarEvent
            size={34}
            className="text-purple-500 mb-4"
          />

          <p className="text-zinc-400">
            Events
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {holidays.length}
          </h2>

        </div>

      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h2 className="text-2xl font-semibold mb-6">
          Quick Access
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">

          <Link
            to="/notes"
            className="bg-zinc-800 rounded-xl p-5 hover:bg-zinc-700 transition flex justify-between items-center"
          >
            Notes
            <IconArrowRight />
          </Link>

          <Link
            to="/todos"
            className="bg-zinc-800 rounded-xl p-5 hover:bg-zinc-700 transition flex justify-between items-center"
          >
            Todos
            <IconArrowRight />
          </Link>

          <Link
            to="/sgpa_calculator"
            className="bg-zinc-800 rounded-xl p-5 hover:bg-zinc-700 transition flex justify-between items-center"
          >
            SGPA
            <IconArrowRight />
          </Link>

          <Link
            to="/calander"
            className="bg-zinc-800 rounded-xl p-5 hover:bg-zinc-700 transition flex justify-between items-center"
          >
            Calendar
            <IconArrowRight />
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Home;