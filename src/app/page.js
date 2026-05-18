"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = localStorage.getItem("notesLS");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notesLS", JSON.stringify(notes));
  }, [notes]);

  const [showModal, setShowModal] = useState(false);
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [selectedId, setSelectedId] = useState(false);

  const [isEdit, setIsEdit] = useState(false);
  const handleEdit = (note) => {
    setJudul(note.judul);
    setIsi(note.isi);
    setSelectedId(note.id);
    setIsEdit(true);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = confirm("Apakah anda yakin ingin menghapus catatan ini?")
    if (confirmDelete) {
      const filteredNotes = notes.filter((note) => note.id !== id);
      setNotes(filteredNotes);
    }
  }

  const resetForm = () => {
    setJudul("");
    setIsi("");
    setSelectedId(null);
    setIsEdit(false);
  }

  const simpanArrowFunction = (e) => {
    e.preventDefault();

    if (!judul || !isi) {
      alert("judul dan isi wajib di isi!")
      return;
    }

    if (isEdit) {
      const updateNotes = notes.map((note) =>
        note.id === selectedId ? {
          ...note,
          judul,
          isi,
        } : note
      );
      setShowModal(false);
      setNotes(updateNotes);

    } else {
      const newNotes = {
        id: Date.now(),
        judul,
        isi,
      };
      setNotes([...notes, newNotes]);
      setShowModal(false);
    }

  };

  return (
    <>
      <main className="min-h-screen bg-linear-to-br from-pink-300 via-white font-bold">
        <h1 className="text-center text-3xl text-pink-400 mt-8">Notes App</h1>

        <div>
          {notes.map((note) => (
            <div
              className="rounded-2xl bg-black/50 p-4 m-4 flex justify-between items-start text-white"
              key={note.id}
            >
              <div className="flex-1 mr-4">
                <h1 className="text-xl font-bold mb-2">{note.judul}</h1>
                <p>{note.isi}</p>
              </div>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(note)} className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 transition flex items-center justify-center">
                  ✏️
                </button>
                <button onClick={() => handleDelete(note.id)} className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 transition font-bold flex items-center justify-center text-white">
                  X
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => { resetForm(); setShowModal(true); }}
          className="bg-green-800 w-13 h-13 bottom-4 right-4 fixed rounded-full">
          +
        </button>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80 shadow-xl">
            <h2 className="mb-3 font-bold text-black text-center text-2xl">
              {isEdit ? "Edit Note" : "Note Baru"}
            </h2>
            <form onSubmit={simpanArrowFunction}>
              <input
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full p-2 mb-3 border-2 border-black rounded placeholder-gray-500 text-black"
                placeholder="Judul"
              />
              <textarea
                value={isi}
                onChange={(e) => setIsi(e.target.value)}
                className="w-full p-2 mb-2 border-2 border-black rounded placeholder-gray-500 resize-none text-black"
                placeholder="Isi Catatan"
              />
              <div className="flex justify-between mt-2">
                <button className="bg-red-500 p-2 rounded w-20 hover:bg-red-400" type="cancel" onClick={() => setShowModal(false)}>
                  Batal
                </button>
                <button
                  className=" p-2 rounded bg-green-700 w-20 hover:bg-green-600"
                  type="submit"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}