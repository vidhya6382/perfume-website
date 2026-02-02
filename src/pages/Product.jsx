import "./style.css";
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png'; 
import img3 from '../assets/img3.png';   
export default function Product() {
return (
<section className="product-page">
<p className="breadcrumb">Home › Collections › <b>Perfume</b></p>
<h2 className="collection-title">Luminous Collection</h2>
<div className="product-grid">
<div className="gallery">
 <img src={img1} alt="Perfume" className="main-img" />
<div className="thumbs">
<img src={img1} alt="thumb1" />
<img src={img2} alt="thumb2" />
<img src={img3} alt="thumb3" />
</div>
<p className="view-text">click to see the full view</p>
<ul className="specs">
<li><b>Brand:</b> KHUFLA</li>
<li><b>Item Form:</b> Liquid</li>
<li><b>Volume:</b> 50 Milliliters</li>
<li><b>Scent:</b> Citrus, Floral, Fresh</li>
<li><b>Special:</b> Long lasting</li>
</ul>
</div>
<div className="info">
<h1>Channel Channce Eau Tendre For Women | Woody Aromatic Fragrances | Long Lasting Women Perfume | Fragrance Suitable for Any Occasion | Gift For Her</h1>
<div className="rating">★★★★★</div>
<p className="price">₹550.00 <span>(100 ml)</span></p>
<p className="delivery">FREE delivery <b>Wednesday, 24 September</b></p>
<p className="stock">In stock</p>
<p><b>Sold by:</b> Enchanted</p>
<p><b>Payment:</b> Secure transaction</p>


<select className="qty"><option>Quantity: 1</option></select>
<button className="btn cart">Add to cart</button>
<button className="btn buy">Buy Now</button>


<h3>About this item</h3>
<ul className="about">
<li>Fragrance inspired by Channel Chance Eau Tendre</li>
<li>Longevity: 2–3 hrs strong projection, 4–6 hrs sillage</li>
<li>EDP concentration 30–35%</li>
<li>Scent Notes: Grapefruit, Jasmine, Iris, Amber</li>
<li>Premium long lasting fragrance</li>
</ul>
</div>
</div>
<div className="usage">
<img src="perfumewebsite/src/assets/4.png" />
<div>
<h2>How to use</h2>
<p>Apply on wrists and neck. Layer with complementary body care.</p>
<h4>Top notes</h4>
<p>Roman Chamomile, Cardamom, Pink Pepper</p>
<h4>Important information</h4>
<p>Store in a cool and dry place. Spray 3–6 inches from skin.</p>
</div>
</div>


<div className="benefits">
<div>📦 Secure package</div>
<div>⏱ Timely Delivery</div>
<div>🚚 Free Shipping</div>
</div>


<div className="brands">
<div className="brand-text">
<h2>#1 BRANDS IN THE MARKET</h2>
<p>Premium perfume collections with natural ingredients.</p>
<button className="whatsapp">Contact on Whatsapp</button>
</div>
 <div className="brand-images">
          <img src={img1} alt="brand1" />
          <img src={img2} alt="brand2" />
          <img src={img3} alt="brand3" />
        </div>
</div>
</section>
);
}