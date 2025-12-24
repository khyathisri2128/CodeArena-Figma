import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="signup-page container">
      <div className="row align-items-center">

        <div className="col-12 col-lg-6">
          <h1 className="signup-title">Login into your account</h1>
          <p className="signup-subtitle">
            its easy!just take a minute and provide the details
          </p>

          <form onSubmit={handleSubmit}>
            <div className="floating-input mb-4">
              <input type="email" required placeholder="Email " />
              <label>Email</label>
            </div>

            <div className="floating-input mb-4">
              <input type="password" required placeholder="Password " />
              <label>Password</label>
            </div>

            <button type="submit" className="signup-btn">
              Login
            </button>

            <p className="login-text">
              Don’t have an account?{" "}
              <Link to="/signup" className="login-link">
                Signup
              </Link>
            </p>
          </form>
        </div>

        <div className="col-lg-6 d-none d-lg-flex justify-content-center">
          <img
            src="/images/codearena.jpeg"
            alt="Login"
            className="signup-image"
          />
        </div>

      </div>
    </div>
  );
}