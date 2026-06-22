import { useParams } from "react-router-dom";

function NoteDetails({ notes }) {

  const { id } = useParams();

  const note = notes.find(
    (n) => n.id.toString() === id
  );

  if (!note) {
    return <h2>Note Not Found</h2>;
  }

  return (
    <div>
      <h1>{note.title}</h1>

      <p>{note.content}</p>
    </div>
  );
}

export default NoteDetails;