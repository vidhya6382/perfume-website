import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import home1 from '../assets/home1.png';
import home2 from '../assets/home2.png';
import home3 from '../assets/home3.png';
import home4 from '../assets/home4.png';
export default function HomePage() {
  const [products, setProducts] = useState([]);
const navigate = useNavigate();

  useEffect(() => {
    fetch("/Products.json")
      .then(res => res.json())
      .then(data => setProducts(data.slice(0, 5)));
  }, []);

  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h4>Enhance your natural radiance</h4>
          <h1>THE ART OF SCENT,<br />THE ESSENCE OF SPRING</h1>
          <p>
            Discover the best perfume collections. Find your signature scent today
          </p>

          <div className="hero-buttons">
            
          <button className="btn-light" onClick={() => navigate("/Collections")}>Our Collections
</button>

            <button className="btn-dark" onClick={()=>navigate("/Collections")}>Shop Now</button>
          </div>
        </div>

        <div className="hero-right">
          <img src={home1} alt="perfume" />
        </div>
      </section>

      {/* TRENDING */}
      <section className="trending">
        <h2 className="padd">Trending Products</h2>

        <div className="trending-grid">
          {products.map(p => (
            <div key={p.id} className="trend-card">
              <span className="badge">-41%</span>
              <img src={p.image} alt={p.title} />
              <h4>{p.title}</h4>
              <p>₹{p.price}</p>
              <button className="btn3" onClick={()=>navigate("/Collections")}>Visit</button>
            </div>
          ))}
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="commitment">
        <img src={home2} alt="bottle" />
        <div>
          <h2 className="f1">A COMMITMENT TO PURITY</h2>
          <p className="f2">
            We believe in sustainable luxury. Every product we display is crafted
            with responsibly sourced ingredients.
          </p>
          <button className="f3">Learn More</button>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div><h3>140+</h3><p>Products Available</p></div>
        <div><h3>1M+</h3><p>Sales Already</p></div>
        <div><h3>2M+</h3><p>Trusted Customers</p></div>
      </section>

      {/* WHY CHOOSE */}
      <section className="why">
       
 <h2 className="center">WHY CHOOSE US</h2>
        <div className="why-grid stats">
          
          <div className="why-card">
            <h4>01</h4>
            <p>Artistic Design</p>
          </div>
          <div className="why-card">
            <h4>02</h4>
            <p>Organic Ingredients</p>
          </div>
          <div className="why-card">
            <h4>03</h4>
            <p>Sustainable Elegance</p>
          </div>
          <div className="why-card">
            <h4>04</h4>
            <p>Exclusive Collections</p>
          </div>
        </div>
      </section>

      {/* BEAUTY */}
      <section className="beauty">
        <img src={home3} />
        <div>
          <h2>AWAKEN YOUR INNER BEAUTY</h2>
          <p>
            Timeless fragrances crafted with passion and elegance.
          </p>
        </div>
        <img src={home4} />
      </section>

      {/* REVIEW */}
      <section className="review">
        <p>⭐⭐⭐⭐⭐</p>
        <p>
          This is the best place to buy perfumes online. The quality is amazing.
        </p>
        <h4>– Sophia (Costume Designer)</h4>
      </section>
<br></br>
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
      <br></br>
    </div>
    
  );
}
