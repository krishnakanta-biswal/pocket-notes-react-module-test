import { useState } from "react";
import { getInitials } from "../utils/helpers";
import "../styles/sidebar.css";

function Sidebar({ groups, setData, activeGroup, setActiveGroup }) {
  const [showModal, setShowModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("#B38BFA");

  const colors = [
    "#B38BFA",
    "#FF79F2",
    "#43E6FC",
    "#F19576",
    "#0047FF",
    "#6691FF",
  ];

  const createGroup = () => {
    const trimmed = groupName.trim();

    // Validation
    if (trimmed.length < 2) return;

    // Case insensitive duplicate check
    const exists = groups.find(
      (g) => g.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) return;

    const newGroup = {
      id: Date.now(),
      name: trimmed,
      initials: getInitials(trimmed),
      color: selectedColor,
      notes: [],
    };

    setData((prev) => ({
      ...prev,
      groups: [...prev.groups, newGroup],
    }));

    setGroupName("");
    setSelectedColor("#B38BFA");
    setShowModal(false);
  };

  return (
    <div className="sidebar">
      <h1 className="logo">Pocket Notes</h1>

      <div className="groups">
        {groups.map((group) => (
          <div
            key={group.id}
            className={`group ${
              activeGroup?.id === group.id ? "active" : ""
            }`}
            onClick={() => setActiveGroup(group)}
          >
            <div
              className="circle"
              style={{ background: group.color }}
            >
              {group.initials}
            </div>
            <span>{group.name}</span>
          </div>
        ))}
      </div>

      <button
        className="add-button"
        onClick={() => setShowModal(true)}
      >
        +
      </button>

      {showModal && (
        <div
          className="overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Create New Group</h3>

            <input
              placeholder="Enter group name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />

            <div className="color-picker">
              <p>Choose colour</p>
              <div className="colors">
                {colors.map((color) => (
                  <span
                    key={color}
                    className={`color-circle ${
                      selectedColor === color ? "selected" : ""
                    }`}
                    style={{ background: color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>

            <button
              className="create-btn"
              onClick={createGroup}
            >
              Create
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;