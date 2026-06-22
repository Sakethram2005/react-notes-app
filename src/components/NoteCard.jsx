import { Link } from "react-router-dom";

function NoteCard({ note }) {
  return (
    <div>
      <Link to={`/note/${note.id}`}>
        View Note
      </Link>
    </div>
  );
}

export default NoteCard;