import NoteItem from "./NoteItem";

function NoteList({ notes, onDelete, onUpdate }) {
  if (notes.length === 0) return <p>No notes yet.</p>;
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </ul>
  );
}

export default NoteList;