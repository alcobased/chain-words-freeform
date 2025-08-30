import React from "react";

export default function SidePanel() {
  const words = ["Apple", "Banana", "Cherry", "Dragonfruit"];

  return (
    <aside className="side-panel">
      <h2>Word List</h2>
      <ul>
        {words.map((word, i) => (
          <li key={i}>{word}</li>
        ))}
      </ul>
    </aside>
  );
}
