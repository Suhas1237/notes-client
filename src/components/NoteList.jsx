import NoteItem from "./NoteItem";

function NoteList({ notes }) {
  if (notes.length === 0) return <p>No notes yet.</p>;
  return (
    <ul>
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </ul>
  );
}

export default NoteList;