export default function Header({ onCartClick, favoritesCount, cartCount }) {
  return (
    <header className="header">
      <div className="logo">Fashionee</div>
      <div className="icons">
        <span>❤️ {favoritesCount}</span>
        <span onClick={onCartClick} style={{ cursor: "pointer" }}>🛒 {cartCount}</span>
      </div>
    </header>
  );
};

export default function ContentBlock({ pageName, onPageChange }) {
  return (
    <div className="content-block">
      <h1 onClick={() => onPageChange(pageName)} style={{ cursor: "pointer" }}>
        {pageName}
      </h1>
    </div>
  );
}

