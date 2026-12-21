import { useState } from 'react';

function Cart({ cart, removeFromCart, clearCart }) {
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (ordered) {
    return <h1 className="title">🎉 Order Placed Successfully!</h1>;
  }

  if (cart.length === 0) {
    return <h1 className="title">Your Cart is Empty</h1>;
  }

  const handleCheckout = () => {
    setOrdered(true);
    clearCart();
  };

  return (
    <div className="cart">
      <h1 className="title">Your Cart</h1>
      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <span>{item.emoji} {item.name}</span>
          <span>₹{item.price}</span>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}
      <h2>Total: ₹{total}</h2>
      <button className="checkout-btn" onClick={handleCheckout}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;