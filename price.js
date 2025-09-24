import { useState } from "react";

export default function Price({ min, max, onSelect }) {
  const [minPrice, setMinPrice] = useState(min);
  const [maxPrice, setMaxPrice] = useState(max);

  return (
    <div>
      <h3>Цена</h3>
      <input
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(Number(e.target.value))}
        placeholder="Мин"
      />
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        placeholder="Макс"
      />
      <button onClick={() => onSelect({ minPrice, maxPrice })}>Apply Filter</button>
    </div>
  );
}
