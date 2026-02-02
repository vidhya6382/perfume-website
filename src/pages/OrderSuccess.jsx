import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./orderSuccess.css";

function OrderSuccess() {
  const navigate=useNavigate();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const randomId = Math.floor(100000 + Math.random() * 900000);
    setOrderId(`#${randomId}`);
  }, []);
  return (
    <div className="order-page">
      <div className="hero"></div>

      <div className="content">
        <div className="check-icon">✓</div>

        <h2>Order Confirmed!</h2>
        <p className="sub-text">
          Thank you for your purchase. Your order has been received and is being
          processed.
        </p>

        <div className="card">
          <div className="row">
            <div>
              <span>Order Number</span>
              <strong>{orderId}</strong>
            </div>
            <div>
              <span>Estimated Delivery</span>
              <strong>Friday, December 12</strong>
            </div>
          </div>

          <div className="info">
            <div className="info-box">
              <h4>Shipping Updates</h4>
              <p>We'll send shipping updates to your email address.</p>
            </div>

            <div className="info-box">
              <h4>Email Confirmation</h4>
              <p>A confirmation email has been sent with your order details.</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h4>What's Next?</h4>
          <ul>
            <li>Your order is being prepared for shipment</li>
            <li>You'll receive a tracking number via email</li>
            <li>Your fragrances will arrive at your doorstep</li>
          </ul>
        </div>

        <div className="buttons">
          <button onClick={() => navigate("/collections")}>
            Continue Shopping
          </button>
          <button className="secondary">View Order Details</button>
        </div>
      </div>
    </div>
  );
}
export default OrderSuccess;
