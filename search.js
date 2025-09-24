import { useState, useEffect } from "react";

export default function Search({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(value);
    }, 500); 

    return () => clearTimeout(handler);
  }, [value]);

  return (
    <input
      type="text"
      placeholder="Поиск товаров..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{ padding: "5px", marginBottom: "20px", width: "100%" }}
    />
  );
}
