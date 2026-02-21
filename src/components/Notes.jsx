import { useState } from "react";
import { formatDate } from "../utils/helpers";
import "../styles/notes.css";

function Notes({ data, setData, activeGroup, setActiveGroup }) {
  const [text, setText] = useState("");

  // Find fresh version of active group from updated data
  const currentGroup = data.groups.find(
    (group) => group.id === activeGroup?.id
  );

  // ================= EMPTY SCREEN =================
  if (!activeGroup) {
    return (
      <div className="empty-state">
        <div className="empty-content">
          <h1>Pocket Notes</h1>
          <p>Select a group to start writing.</p>
          <div className="encrypted">🔒 end-to-end encrypted</div>
        </div>
      </div>
    );
  }

  // ================= ADD NOTE =================
  const addNote = () => {
    if (!text.trim()) return;

    const newNote = {
      id: Date.now(),
      content: text,
      date: formatDate(),
    };

    const updatedGroups = data.groups.map((group) =>
      group.id === activeGroup.id
        ? { ...group, notes: [...group.notes, newNote] }
        : group
    );

    setData({ groups: updatedGroups });

    setText("");
  };

  // ================= ENTER KEY SAVE =================
  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  return (
    <div className="notes-container">
      {/* HEADER */}
      <div className="notes-header">
        <button
          className="back-btn"
          onClick={() => setActiveGroup(null)}
        >
          ←
        </button>
        <div className="circle">{currentGroup.initials}</div>
        <h3>{currentGroup.name}</h3>
      </div>

      {/* NOTES LIST */}
      <div className="notes-list">
        {currentGroup.notes.map((note) => (
          <div key={note.id} className="note-card">
            <p>{note.content}</p>
            <span>{note.date}</span>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="notes-input">
        <textarea
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
        />
        <button
          className={text.trim() ? "send active" : "send"}
          onClick={addNote}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

export default Notes;