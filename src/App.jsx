import { useState, useEffect } from "react";
import { getNotes, createNote } from "./api";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";

function App() {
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

  return (
    <div className="app">
      <h1>Notes</h1>
      <NoteForm onAdd={handleAdd} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <NoteList notes={notes} />}
    </div>
  );
}

export default App;