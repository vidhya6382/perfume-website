import { useState } from "react";
import "./contact.css";
import banner from "../assets/contact.png"; 
import map from "../assets/map.png"; 
function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    message: "",
    accept: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.firstName || !form.lastName ) {
      alert("Please fill all required fields ");
      return;
    }

    console.log(form);
    alert("Form submitted successfully!");
  };

  return (
    <div className="contact-page">
      <img src={banner} alt="contact" width="100%"/>
      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="row">
            <div>
              <label>First Name</label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Last Name</label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>

          <label>Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
          />

          <label>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />


          <button className="submit-btn">
            Enter <span>↗</span>
          </button>
        </form>

        <div className="contact-info">
          <h4>Telephone</h4>
          <p>+123 456 7890</p>

          <hr />

          <h4>Email</h4>
          <p>abc@gmail.com</p>

          <button className="whatsapp">
            Contact through WhatsApp
          </button>
        </div>
      </div>
<div className="contact-banner">
       <img src={map} alt="contact"/>
       
      </div>
      <div className="quote">
        <p>“If the path be beautiful, let us not ask where it leads.”</p>
        <span>- Anatole France</span>
      </div>
    </div>
  );
}

export default Contact;
