import { useState, useEffect } from "react";
import Header from "./header";
import Cart from "./cart";
import Shop from "./shop";
import productsData from ".products.json"; 
import Search from "./search";
import Categories from "./categorie";
import Price from "./price";
import Colors from "./colors";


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
};

export default function App() {
  const [products, setProducts] = useState(productsData);
  const [filtered, setFiltered] = useState(productsData);

  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("");
  const [priceFilter, setPriceFilter] = useState({});
  const [colorsFilter, setColorsFilter] = useState([]);

  const categories = [...new Set(productsData.map((p) => p.category))];
  const colors = [...new Set(productsData.map((p) => p.color))];
  const minPrice = Math.min(...productsData.map((p) => p.price));
  const maxPrice = Math.max(...productsData.map((p) => p.price));

  useEffect(() => {
    let result = products;

    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (priceFilter.minPrice || priceFilter.maxPrice) {
      result = result.filter(
        (p) =>
          p.price >= (priceFilter.minPrice ?? minPrice) &&
          p.price <= (priceFilter.maxPrice ?? maxPrice)
      );
    }

    if (colorsFilter.length > 0) {
      result = result.filter((p) => colorsFilter.includes(p.color));
    }

    setFiltered(result);
  }, [searchQuery, category, priceFilter, colorsFilter]);

  return (
    <div>
      <Search onSearch={setSearchQuery} />
      <Categories categories={categories} onSelect={setCategory} />
      <Price min={minPrice} max={maxPrice} onSelect={setPriceFilter} />
      <Colors colors={colors} onSelect={setColorsFilter} />

      <p>There are {filtered.length} products in this category</p>
      <Showcase products={filtered} />
    </div>
  );
}
