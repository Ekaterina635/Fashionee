import { useState } from "react";

export default function Colors({ colors, onSelect }) {
  const [selectedColors, setSelectedColors] = useState([]);

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  return (
    <div>
      <h3>Цвета</h3>
      {colors.map((color) => (
        <label key={color} style={{ marginRight: "10px" }}>
          <input
            type="checkbox"
            checked={selectedColors.includes(color)}
            onChange={() => toggleColor(color)}
          />
          {color}
        </label>
      ))}
      <button onClick={() => onSelect(selectedColors)}>Apply Filter</button>
    </div>
  );
}
