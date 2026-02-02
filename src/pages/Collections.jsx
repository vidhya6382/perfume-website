import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./Collections.css";

export default function Collections() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/Products.json")
      .then(res => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => setError(err.message));
  }, []);

  const grouped = useMemo(() => {
    const result = {};
    products.forEach(product => {
      if (!result[product.brand]) {
        result[product.brand] = [];
      }
      result[product.brand].push(product);
    });
    return result;
  }, [products]);

  // ✅ ADD TO CART FUNCTION (EXTRA CODE)
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate(`/product/${product.id}`);
  };

  if (error) {
    return <h2 style={{ color: "red" }}>{error}</h2>;
  }

  return (
    <div className="collections-page">
      <h2 className="title">Our Exclusive Collections</h2>

      {Object.keys(grouped).map(brand => (
        <section key={brand} className="brand-section">
          <h3>{brand}</h3>

          <div className="grid">
            {grouped[brand].map(p => (
              <div key={p.id} className="card">
                <span className="offer">-41%</span>

                <img src={p.image} alt={p.title} />

                <h4>{p.title}</h4>
                <p className="price">₹{p.price}</p>

                <div className="flex">
                  <button onClick={() => navigate(`/product/${p.id}`)}>
                    Buy Now
                  </button>
                  <p
                    style={{ cursor: "pointer" }}
                    onClick={() => addToCart(p)}
                  >
                    🛒
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button className="view-more">View more collections</button>
        </section>
      ))}

      <div className="last">
        <h1>
          Stay Connected With <span className="orange">Divine Aura</span>
        </h1>
        <p>
          Receive exclusive offers, first looks at new fragrances, and
          invitations to special events
        </p>
      </div>

      <div className="enter">
        <button className="btn1">Enter Your Email</button>
        <button className="btn2">Subscribe Now</button>
      </div>
    </div>
  );
}
