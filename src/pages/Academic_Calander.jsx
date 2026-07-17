import React, { useEffect, useState } from "react";
import {
  IconPlus,
  IconTrash,
  IconSearch,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";

const Academic_Calander = () => {
  const [title, setTitle] = useState("");
  const [dob, setDob] = useState("");
  const [search, setSearch] = useState("");

  const [holidays, setHolidays] = useState(() => {
    const saved = localStorage.getItem("holidays");
    return saved ? JSON.parse(saved) : [];
  });

  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  useEffect(() => {
    localStorage.setItem("holidays", JSON.stringify(holidays));
  }, [holidays]);

  const handleDelete = (id) => {
    setHolidays(holidays.filter((holiday) => holiday.id !== id));
  };

  const handleAdd = () => {
    if (!title.trim() || !dob) return;

    setHolidays([
      ...holidays,
      {
        id: Date.now(),
        name: title,
        date: dob,
      },
    ]);

    setTitle("");
    setDob("");
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    cells.push(i);
  }

  const previousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1);
    } else {
      setMonth((prev) => prev - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  };

  const filtered = holidays.filter((holiday) =>
    holiday.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto">

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Academic Calendar
        </h1>

        <p className="text-zinc-400 mt-2">
          Manage holidays, exams and important academic events.
        </p>

      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <div className="flex justify-between items-center mb-6">

          <button
            onClick={previousMonth}
            className="p-2 rounded-xl hover:bg-zinc-800 transition"
          >
            <IconChevronLeft />
          </button>

          <h2 className="text-2xl font-bold">
            {months[month]} {year}
          </h2>

          <button
            onClick={nextMonth}
            className="p-2 rounded-xl hover:bg-zinc-800 transition"
          >
            <IconChevronRight />
          </button>

        </div>

        <div className="grid grid-cols-7 gap-2 mb-3">

          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-zinc-400 font-semibold"
            >
              {day}
            </div>
          ))}

        </div>

        <div className="grid grid-cols-7 gap-2">

          {cells.map((day, index) => {

            if (!day)
              return <div key={index} className="h-20"></div>;

            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            const event = holidays.find((holiday) => {
              const d = new Date(holiday.date);

              return (
                d.getDate() === day &&
                d.getMonth() === month &&
                d.getFullYear() === year
              );
            });

            return (
              <div
                key={index}
                className={`h-20 rounded-xl border border-zinc-800 p-2 transition hover:bg-zinc-800 ${
                  isToday
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-950"
                }`}
              >
                <div className="font-semibold">{day}</div>

                {event && (
                  <div className="mt-2 text-[10px] bg-green-600 rounded px-1 truncate">
                    {event.name}
                  </div>
                )}
              </div>
            );
          })}

        </div>

      </div>

      <div className="relative mt-8">

        <IconSearch
          size={20}
          className="absolute left-4 top-3.5 text-zinc-500"
        />

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-8">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Event Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-semibold hover:scale-105 transition"
          >
            <IconPlus size={20} />
            Add Event
          </button>

        </div>

      </div>

      <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">

        <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center">

          <h2 className="text-xl font-semibold">
            Upcoming Events
          </h2>

          <span className="text-zinc-400">
            {filtered.length} Events
          </span>

        </div>

        {filtered.length === 0 ? (

          <div className="py-20 text-center">

            <h2 className="text-2xl font-semibold">
              No Events Added
            </h2>

            <p className="text-zinc-500 mt-2">
              Add your first academic event above.
            </p>

          </div>

        ) : (

          <div className="divide-y divide-zinc-800">

            {filtered.map((holiday) => (

              <div
                key={holiday.id}
                className="flex justify-between items-center px-6 py-5 hover:bg-zinc-800 transition"
              >

                <div>

                  <h3 className="text-lg font-semibold">
                    {holiday.name}
                  </h3>

                  <p className="text-zinc-500 mt-1">
                    {new Date(holiday.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                </div>

                <button
                  onClick={() => handleDelete(holiday.id)}
                  className="p-3 rounded-xl bg-red-500/20 hover:bg-red-600 transition"
                >
                  <IconTrash size={20} />
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Academic_Calander;