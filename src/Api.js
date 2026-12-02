const API_URL = "http://localhost:3000/api/notes";

export async function getNotes() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Failed to load notes (${res.status})`);
  return res.json();
}

export async function createNote(title) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`Failed to create note (${res.status})`);
  return res.json();
}

export async function updateNote(id, title) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`Failed to update note (${res.status})`);
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Failed to delete note (${res.status})`);
}