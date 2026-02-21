// ================= SAVE =================
export const saveData = (data) => {
  try {
    localStorage.setItem("pocket_notes", JSON.stringify(data));
  } catch (error) {
    console.error("Error saving data:", error);
  }
};

// ================= LOAD =================
export const loadData = () => {
  try {
    const stored = localStorage.getItem("pocket_notes");

    if (!stored) {
      return { groups: [] };
    }

    const parsed = JSON.parse(stored);

    // Safety check
    if (!parsed.groups || !Array.isArray(parsed.groups)) {
      return { groups: [] };
    }

    return parsed;
  } catch (error) {
    console.error("Error loading data:", error);
    return { groups: [] };
  }
};