import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css"
export default function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <div className="signup-page container">
      <div className="row align-items-center">

        {/* LEFT FORM */}
        <div className="col-12 col-lg-6">
          <h1 className="signup-title">Create an account</h1>
          <p className="signup-subtitle"> 
            It’s easy! Just take a minute and provide the details
          </p>

          <form onSubmit={handleSubmit}>
            <div className="floating-input mb-4">
              <input type="email" required placeholder=" " />
              <label>Email or Phone</label>
            </div>

            <div className="floating-input mb-4">
              <input type="text" required placeholder=" " />
              <label>Full Name</label>
            </div>

            <div className="floating-input mb-4">
              <input type="password" required placeholder=" " />
              <label>Create Password</label>
            </div>

            <div className="floating-input mb-4">
              <input type="password" required placeholder=" " />
              <label>Confirm Password</label>
            </div>

            <button type="submit" className="signup-btn">
              Signup
            </button>

            <p className="login-text">
              Already Have An Account?{" "}
              <Link to="/login" className="login-link">
                Login
              </Link>
            </p>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className="col-lg-6 d-none d-lg-flex justify-content-center position-relative">
          <img
            src="/images/codearena.jpeg"
            alt="Signup"
            className="signup-image"
          />
        </div>

      </div>
    </div>
  );
}