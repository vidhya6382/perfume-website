import { useState, useEffect } from "react";
import "./SignIn.css";

function SignIn() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  useEffect(() => {
    // simple effect (debug / example)
    console.log(form);
  }, [form]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please enter email and password");
      return;
    }

    alert("Signed in successfully");
  };

  return (
    <div className="signin-wrapper">
      <p className="welcome-text">Welcome back to Divine Aura</p>

      <div className="signin-card">
        <h2>Sign In</h2>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <div className="input-box">
            <span className="icon">✉</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <label>Password</label>
          <div className="input-box">
            <span className="icon">🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="options">
            <label className="remember">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              Remember me
            </label>

            <span className="forgot">Forgot password?</span>
          </div>

          <button type="submit" className="signin-btn">
            Sign In
          </button>
        </form>

        <p className="signup-text">
          Don&apos;t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
