// ================= INITIALS =================
export const getInitials = (name) => {
  if (!name) return "";

  const words = name
    .trim()
    .split(" ")
    .filter((word) => word.length > 0);

  if (words.length >= 2) {
    return (
      words[0][0] + words[1][0]
    ).toUpperCase();
  }

  return words[0].slice(0, 2).toUpperCase();
};

// ================= FORMAT DATE =================
export const formatDate = () => {
  const now = new Date();

  const date = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${date} • ${time}`;
};