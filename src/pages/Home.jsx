import NoteCard from "../components/NoteCard";

function Home({ notes }) {
  return (
    <div>
      <h1>All Notes</h1>

      {notes.map((note, index) => (
        <div key={note.id}>
          <h3>{index + 1}. {note.title}</h3>

          <NoteCard note={note} />
        </div>
      ))}
    </div>
  );
}

export default Home;