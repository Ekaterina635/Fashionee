import { useState } from "react";

export default function Showcase({ products, onToggleFavorite, onAddToCart, favorites }) {
  return (
    <div className="showcase">
      {products.map((product) => {
        const isFavorite = favorites.includes(product.id);
        return (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.price} ₽</p>
            <button onClick={() => onAddToCart(product)}>Купить</button>
            <span
              style={{ cursor: "pointer", color: isFavorite ? "red" : "black" }}
              onClick={() => onToggleFavorite(product.id)}
            >
              ❤
            </span>
          </div>
        );
      })}
    </div>
  );
}
