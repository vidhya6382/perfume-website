import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h2 className="logo">DIVINE AURA</h2>

          <p className="download">Download</p>
          <div className="store-icons">
            <span className="badge">App Store</span>
            <span className="badge">Google Play</span>
          </div>

          <p className="secure">Secure Payments</p>
          <div className="payments">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Paypal</span>
          </div>
        </div>

        <div className="footer-col">
          <h3>Pages</h3>
          <ul>
            <li>Home</li>
            <li>Collections</li>
            <li>Brand</li>
            <li>Blog</li>
            <li>Our Service</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>📞 +91 123 456 7890</p>
          <p>✉ info@divineaura.com</p>
          <p>
            📍 123 Fragrance Lane, DC <br />
            Pondicherry
          </p>
        </div>

        <div className="footer-col">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>

          <h3 className="legal">Legal Links</h3>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Shipping Policy</p>
        </div>
      </div>

      <p className="copyright">
        ©2025 Divine Aura. All rights reserved
      </p>
    </footer>
  );
}
