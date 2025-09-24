export default function Cart({ cart, onChangeQuantity, onRemove }) {
  return (
    <div className="cart">
      <h2>Корзина</h2>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} width={50} />
            <h3>{item.title}</h3>
            <p>{item.price} ₽</p>
            <div>
              <button onClick={() => onChangeQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onChangeQuantity(item.id, +1)}>+</button>
            </div>
            <button onClick={() => onRemove(item.id)}>Удалить</button>
          </div>
        ))
      )}
    </div>
  );
}
