import React, { useEffect, useRef, useState } from "react";
import { IconEdit, IconPlus, IconTrash, IconBook2 } from "@tabler/icons-react";

const Sgpa_calculator = () => {
  const [subname, setSubname] = useState("");
  const [grade, setGrade] = useState("");
  const [granted, setGranted] = useState("");

  const [subject, setSubject] = useState(() => {
    const saved = localStorage.getItem("subject");
    return saved ? JSON.parse(saved) : [];
  });

  const contentref = useRef();

  const capitalizefirstletter = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  const handleAdd = () => {
    if (
      Number(grade) > 10 ||
      Number(granted) > 10 ||
      Number(grade) <= 0 ||
      Number(granted) <= 0 ||
      subname.trim() === ""
    )
      return;

    setSubject([
      ...subject,
      {
        id: Date.now(),
        name: subname,
        credit: grade,
        achieved: granted,
      },
    ]);

    setSubname("");
    setGrade("");
    setGranted("");
  };

  const handleDelete = (id) => {
    setSubject(subject.filter((sub) => sub.id !== id));
  };

  const handleEdit = (id) => {
    const sub = subject.find((item) => item.id === id);

    setSubname(sub.name);
    setGrade(sub.credit);
    setGranted(sub.achieved);

    handleDelete(id);

    contentref.current.focus();
  };

  useEffect(() => {
    localStorage.setItem("subject", JSON.stringify(subject));
  }, [subject]);

  let totalCredit = 0;
  let achievedPoints = 0;

  subject.forEach((sub) => {
    totalCredit += Number(sub.credit);
    achievedPoints += Number(sub.credit) * Number(sub.achieved);
  });

  const sgpa = totalCredit
    ? (achievedPoints / totalCredit).toFixed(2)
    : "0.00";

  return (
    <div className="max-w-7xl mx-auto">



      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          SGPA Calculator
        </h1>

        <p className="text-zinc-400 mt-2">
          Calculate your semester GPA with ease.
        </p>

      </div>



      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">

        <div className="grid lg:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Subject Name"
            value={subname}
            onChange={(e) => setSubname(e.target.value)}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            min={1}
            max={10}
            placeholder="Credits"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            ref={contentref}
            type="number"
            min={1}
            max={10}
            placeholder="Grade"
            value={granted}
            onChange={(e) => setGranted(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:scale-105 transition font-semibold"
          >
            <IconPlus size={20} />
            Add Subject
          </button>

        </div>

      </div>


      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <p className="text-zinc-400">
            Subjects
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {subject.length}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <p className="text-zinc-400">
            Total Credits
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {totalCredit}
          </h2>

        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6">

          <p className="text-blue-100">
            Current SGPA
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {sgpa}
          </h2>

        </div>

      </div>


      <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">

        {subject.length === 0 ? (
          <div className="py-20 text-center">

            <IconBook2
              size={60}
              className="mx-auto text-zinc-600"
            />

            <h2 className="text-2xl mt-5 font-semibold">
              No Subjects Added
            </h2>

            <p className="text-zinc-500 mt-2">
              Add your first subject above.
            </p>

          </div>
        ) : (
          <>

            <div className="grid grid-cols-[3fr_1fr_1fr_1fr_0.4fr_0.4fr] bg-zinc-800 p-5 text-zinc-300 font-semibold sticky top-0">

              <div>Subject</div>
              <div>Credits</div>
              <div>Grade</div>
              <div>Points</div>
              <div></div>
              <div></div>

            </div>


            {subject.map((sub) => (
              <div
                key={sub.id}
                className="grid grid-cols-[3fr_1fr_1fr_1fr_0.4fr_0.4fr] p-5 border-t border-zinc-800 items-center hover:bg-zinc-800 transition"
              >
                <div className="font-medium">
                  {capitalizefirstletter(sub.name)}
                </div>

                <div>{sub.credit}</div>

                <div>{sub.achieved}</div>

                <div className="font-semibold text-green-400">
                  {sub.credit * sub.achieved}
                </div>

                <button
                  onClick={() => handleEdit(sub.id)}
                  className="p-2 rounded-lg hover:bg-blue-600 transition"
                >
                  <IconEdit size={20} />
                </button>

                <button
                  onClick={() => handleDelete(sub.id)}
                  className="p-2 rounded-lg hover:bg-red-600 transition"
                >
                  <IconTrash size={20} />
                </button>
              </div>
            ))}
          </>
        )}

      </div>

    </div>
  );
};

export default Sgpa_calculator;