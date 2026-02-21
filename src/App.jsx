import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Notes from "./components/Notes";
import { saveData, loadData } from "./utils/storage";
import "./styles/layout.css";

function App() {
  const [data, setData] = useState(() => loadData());
  const [activeGroupId, setActiveGroupId] = useState(null);

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveData(data);
  }, [data]);

  // Find fresh active group from latest data
  const activeGroup = data.groups.find(
    (group) => group.id === activeGroupId
  );

  return (
    <div className="app-container">
      <Sidebar
        groups={data.groups}
        setData={setData}
        activeGroup={activeGroup}
        setActiveGroup={(group) =>
          setActiveGroupId(group ? group.id : null)
        }
      />

      <Notes
        data={data}
        setData={setData}
        activeGroup={activeGroup}
        setActiveGroup={(group) =>
          setActiveGroupId(group ? group.id : null)
        }
      />
    </div>
  );
}

export default App;