import { useState } from "react";
import { getNotes, createNote } from "./api";
import NoteForm from "./components/NoteForm";
function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await onAdd(title.trim());
    setTitle("");
  }

  async function handleAdd(title) {
  try {
    const newNote = await createNote(title);
    setNotes([...notes, newNote]);
  } catch (err) {
    setError(err.message);
  }
}
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Write a note..."
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default NoteForm;