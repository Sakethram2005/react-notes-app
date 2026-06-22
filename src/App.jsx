import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NewNote from "./pages/NewNote";
import NoteDetails from "./pages/NoteDetails";

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "React Notes",
      content: "Learning React Router"
    }
  ]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home notes={notes} />}
        />

        <Route
          path="/new"
          element={
            <NewNote
              notes={notes}
              setNotes={setNotes}
            />
          }
        />

        <Route
          path="/note/:id"
          element={<NoteDetails notes={notes} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;