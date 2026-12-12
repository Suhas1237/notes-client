import { useState, useEffect } from "react";
import { getNotes, createNote, updateNote, deleteNote } from "../api";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

function Home() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setNotes(await getNotes());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleAdd(title) {
    try {
      const newNote = await createNote(title);
      setNotes([...notes, newNote]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(id, title) {
    try {
      const updated = await updateNote(id, title);
      setNotes(notes.map((n) => (n.id === id ? updated : n)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNote(id);
      setNotes(notes.filter((n) => n.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Notes</h1>
      <NoteForm onAdd={handleAdd} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <NoteList notes={notes} onDelete={handleDelete} onUpdate={handleUpdate} />
      )}
    </div>
  );
}

export default Home;