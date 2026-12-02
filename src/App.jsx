import { useState, useEffect } from "react";
import { getNotes } from "./api";
import NoteList from "./components/NoteList";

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

  return (
    <div className="app">
      <h1>Notes</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <NoteList notes={notes} />}
    </div>
  );
}

export default App;