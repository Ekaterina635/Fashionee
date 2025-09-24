import { useState } from "react";

export default function Categories({ categories, onSelect }) {
  const [selected, setSelected] = useState("");

  return (
    <div>
      <h3>Категории</h3>
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Все категории</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <button onClick={() => onSelect(selected)}>Apply Filter</button>
    </div>
  );
}
