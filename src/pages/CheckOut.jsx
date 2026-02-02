import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    street: "",
    city: "",
    zip: "",
    card: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePay = () => {
    for (let key in form) {
      if (form[key].trim() === "") {
        alert("Please fill all details");
        return;
      }
    }
    alert("Payment Successful 🎉");
    navigate("/ordersuccess");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-form">
          <h3>Payment</h3>

          <label>Email Address</label>
          <input name="email" onChange={handleChange} placeholder="you@example.com" />

          <h4>Shipping Address</h4>

          <label>Street</label>
          <input name="street" onChange={handleChange} placeholder="123 Main St" />

          <div className="checkout-row">
            <input name="city" onChange={handleChange} placeholder="City" />
            <input name="zip" onChange={handleChange} placeholder="ZIP Code" />
          </div>

          <h4>Payment Details</h4>

          <input name="card" onChange={handleChange} placeholder="Card Number" />
          <input name="name" onChange={handleChange} placeholder="Cardholder Name" />

          <div className="checkout-row">
            <input name="expiry" onChange={handleChange} placeholder="MM/YY" />
            <input name="cvv" onChange={handleChange} placeholder="CVV" />
          </div>

         
          <button onClick={() => navigate("/ordersuccess")}>
            Pay
          </button>

        </div>

      </div>
    </div>
  );
}
