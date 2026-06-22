import NoteForm from "../components/NoteForm";

function NewNote({ notes, setNotes }) {

  function addNote(title, content) {

    const newNote = {
      id: Date.now(),
      title,
      content
    };

    setNotes([...notes, newNote]);
  }

  return (
    <div>

      <h1>Add New Note</h1>

      <NoteForm addNote={addNote} />

    </div>
  );
}

export default NewNote;