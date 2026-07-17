import React, { useEffect, useRef, useState } from "react";
import {
  IconSearch,
  IconPlus,
  IconEdit,
  IconTrash,
  IconNotebook,
} from "@tabler/icons-react";

const Notes = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [current, setCurrent] = useState("");
  const [desc, setDesc] = useState("");
  const [search, setSearch] = useState("");
  const [shouldScroll, setShouldScroll] = useState(false);

  const titleRef = useRef();
  const notesRef = useRef();

  const capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));

    if (shouldScroll && notesRef.current) {
      notesRef.current.scrollTop = notesRef.current.scrollHeight;
      setShouldScroll(false);
    }
  }, [notes, shouldScroll]);

  const handleAdd = () => {
    if (!current.trim()) return;

    setNotes([
      ...notes,
      {
        id: Date.now(),
        title: current,
        description: desc,
        created: new Date().toLocaleDateString(),
      },
    ]);

    setCurrent("");
    setDesc("");
    setShouldScroll(true);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleEdit = (id) => {
    const note = notes.find((n) => n.id === id);

    setCurrent(note.title);
    setDesc(note.description);

    handleDelete(id);

    titleRef.current.focus();
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">


      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          My Notes
        </h1>

        <p className="text-zinc-400 mt-2">
          Save your ideas, revision notes and important information.
        </p>

      </div>


      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

        <div className="flex items-center gap-4">

          <div className="relative flex-1">

            <IconSearch
              className="absolute left-4 top-3.5 text-zinc-500"
              size={20}
            />

            <input
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold">
            {notes.length} Notes
          </div>

        </div>

      </div>


      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-6">

        <div className="flex gap-4">

          <input
            ref={titleRef}
            type="text"
            placeholder="Note title..."
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 rounded-xl font-semibold hover:scale-105 transition"
          >
            <IconPlus size={20} />
            Add
          </button>

        </div>

        <textarea
          placeholder="Write your note here..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="mt-5 w-full min-h-36 resize-none bg-zinc-800 border border-zinc-700 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>


      <div
        ref={notesRef}
        className="mt-8 space-y-5 max-h-[60vh] overflow-y-auto pr-2"
      >

        {filteredNotes.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl py-20 text-center">

            <IconNotebook
              size={60}
              className="mx-auto text-zinc-600"
            />

            <h2 className="text-2xl font-semibold mt-5">
              No Notes Found
            </h2>

            <p className="text-zinc-500 mt-2">
              Create your first note to get started.
            </p>

          </div>
        ) : (
          filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all shadow-lg"
            >

              <div className="flex justify-between items-start gap-6">

                <div className="flex-1">

                  <h2 className="text-2xl font-semibold break-all">
                    {capitalize(note.title)}
                  </h2>

                  <p className="text-zinc-500 text-sm mt-2">
                    Last Edited • {note.created}
                  </p>

                </div>

                <div className="flex gap-3">

                  <button
                    onClick={() => handleEdit(note.id)}
                    className="p-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 transition"
                  >
                    <IconEdit size={20} />
                  </button>

                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-3 rounded-xl bg-red-600/20 hover:bg-red-600 transition"
                  >
                    <IconTrash size={20} />
                  </button>

                </div>

              </div>

              <div className="mt-5 border-t border-zinc-800 pt-5 text-zinc-300 whitespace-pre-wrap break-words leading-7">
                {note.description}
              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Notes;