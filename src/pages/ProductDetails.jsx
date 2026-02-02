import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductDetails.css";

export default function ProductDetails() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const updateCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const increaseQty = (id) => {
    updateCart(
      cart.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    updateCart(
      cart.map(item =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = cart.length > 0 ? 150 : 0;
  const tax = cart.length > 0 ? 0 : 0;
  const total = subtotal + shipping + tax;

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      <div className="cart-container">
        {/* LEFT */}
        <div className="cart-items">
          {cart.length === 0 && <p>Your cart is empty</p>}

          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-info">
                <h4>{item.title}</h4>
                <p>{item.brand}</p>

                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <div className="cart-price">
                ₹{item.price * item.qty}
                <button onClick={() => removeItem(item.id)}>🗑</button>
              </div>
            </div>
          ))}

          {cart.length > 0 && (
            <button className="clear-cart" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>

        {/* RIGHT */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <p><span>Subtotal</span><span>₹{subtotal}</span></p>
          <p><span>Shipping</span><span>₹{shipping}</span></p>
          <p><span>Tax</span><span>₹{tax}</span></p>
          <hr />
          <p className="total"><span>Total</span><span>₹{total}</span></p>

          <button className="checkout-btn" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>

          <button className="continue-btn" onClick={() => navigate("/collections")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
