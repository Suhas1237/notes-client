import { useState } from "react";

function NoteItem({ note, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);

  async function handleSave() {
    if (!title.trim()) return;
    await onUpdate(note.id, title.trim());
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="note editing">
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button onClick={handleSave}>Save</button>
        <button
          className="secondary"
          onClick={() => {
            setTitle(note.title);
            setEditing(false);
          }}
        >
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className="note">
      <span>{note.title}</span>
      <button className="secondary" onClick={() => setEditing(true)}>Edit</button>
      <button className="danger" onClick={() => onDelete(note.id)}>Delete</button>
    </li>
  );
}

export default NoteItem;