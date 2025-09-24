import { useState, useEffect } from "react";
import Header from "./components/common/Header";
import ContentBlock from "./components/common/ContentBlock";
import Footer from "./components/common/Footer";
import Showcase from "./components/Showcase";
import Cart from "./components/Cart";
import productsData from ".products.json"; 

export default function App() {
  const [page, setPage] = useState("Shop");
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <Header
        onCartClick={() => setPage("Cart")}
        favoritesCount={favorites.length}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
      />

      <ContentBlock pageName={page} onPageChange={setPage} />

      {page === "Shop" && (
        <Showcase
          products={productsData}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
          favorites={favorites}
        />
      )}

      {page === "Cart" && (
        <Cart cart={cart} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />
      )}

      <Footer />
    </div>
  );
}
