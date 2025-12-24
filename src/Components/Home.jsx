import React from "react";
import { useNavigate } from "react-router-dom";
import './Home.css'

import photo1 from "../assets/Image/codearena.jpeg";
import studentImg from "../assets/Image/how-it-works.png.jpeg";

const Home = () => {
  const navigate = useNavigate()
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center hero-row min-vh-100">

            {/* LEFT CONTENT */}
            <div className="col-lg-6 col-md-6 hero-left">
              <h1 className="hero-heading">
                <span className="red">Where </span>
                <span className="blue">Skills</span>
                <br />
                <span className="blue">are Sharpened </span>
                <span className="red">and</span>
                <br />
                <span className="blue">Code Comes to Life</span>
              </h1>

              <p className="hero-subtext">
                Unlock your coding potential through interactive challenges,
                real-time feedback, and a supportive community.
              </p>

              <button className="get-started-btn"
                onClick={() => navigate("/Signup")}
              >Get Started</button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-lg-6 col-md-6 hero-right">
              <img
                src={photo1}
                alt="Hero"
                className="hero-image"
              />
            </div>

          </div>
        </div>
      </section>


      {/* ================= FEATURE HIGHLIGHTS ================= */}
      <div className="feature-scroll">
        <div className="feature-cards">

          <div className="feature-card border-red">
            <div className="feature-icon red-bg">💡</div>
            <h4>Solution Walkthroughs</h4>
            <p>See multiple approaches to each coding challenge.</p>
          </div>

          <div className="feature-card border-red">
            <div className="feature-icon purple-bg">⏱️</div>
            <h4>Real-Time Feedback</h4>
            <p>Get immediate feedback as you code, along with hints.</p>
          </div>

          <div className="feature-card border-red">
            <div className="feature-icon red-bg">📘</div>
            <h4>Adaptive Learning Paths</h4>
            <p>Follow personalized learning paths that adapt to your goals.</p>
          </div>

        </div>
      </div>

      {/* ================= TESTIMONIALS (LEFT + CROSS) ================= */}
      {/* ================= TESTIMONIALS (EXACT IMAGE ALIGNMENT) ================= */}
      <section className="testimonial-exact">
        <div className="container testimonial-container">

          <h2 className="testimonial-heading">
            What Our Students <br /> Say
          </h2>

          <div className="testimonial-stage">

            {/* CARD 1 */}
            <div className="testimonial-box card-1">
              <div className="testimonial-top">
                <img src={photo1} alt="student" />
                <div className="user">
                  <h5>Nutan Sai</h5>
                  <span>Student</span>
                </div>
                <div className="stars">★★★★★</div>
              </div>

              <div className="testimonial-body">
                <p>
                  Thanks to CodeArena, I went from barely understanding loops
                  to solving advanced algorithm challenges. I can’t recommend
                  it enough to fellow students!
                </p>
                <span className="quote">“</span>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="testimonial-box card-2">
              <div className="testimonial-top">
                <img src={photo1} alt="student" />
                <div className="user">
                  <h5>Nutan Sai</h5>
                  <span>Student</span>
                </div>
                <div className="stars">★★★★★</div>
              </div>

              <div className="testimonial-body">
                <p>
                  Thanks to CodeArena, I went from barely understanding loops
                  to solving advanced algorithm challenges. I can’t recommend
                  it enough to fellow students!
                </p>
                <span className="quote">“</span>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="testimonial-box card-3">
              <div className="testimonial-top">
                <img src={photo1} alt="student" />
                <div className="user">
                  <h5>Nutan Sai</h5>
                  <span>Student</span>
                </div>
                <div className="stars">★★★★★</div>
              </div>

              <div className="testimonial-body">
                <p>
                  Thanks to CodeArena, I went from barely understanding loops
                  to solving advanced algorithm challenges. I can’t recommend
                  it enough to fellow students!
                </p>
                <span className="quote">“</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="built-section">
        <div className="container text-center">

          <h2 className="built-heading">
            <span className="red">Built for </span>
            <span className="blue">Every one</span>
          </h2>

          <div className="built-cards">

            {/* FOR PROFESSIONALS */}
            <div className="built-card">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                alt="Professionals"
              />
              <div className="built-overlay">
                <h3>FOR PROFESSIONALS</h3>
                <button
                  className="built-btn"
                  onClick={() => navigate("/signup")}
                >
                  Get Started
                </button>
              </div>
            </div>

            {/* FOR STUDENTS */}
            <div className="built-card">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Students"
              />
              <div className="built-overlay">
                <h3>FOR STUDENTS</h3>
                <button
                  className="built-btn"
                  onClick={() => navigate("/login")}
                >
                  Get Started
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*=========how section==========*/}



      <section className="how-section">
        <div className="how-container">

          {/* IMAGE */}
          <img src={studentImg} alt="Student" className="how-bg-image" />

          {/* CONTENT */}
          <div className="how-right">
            <h2>How It Works</h2>
            <p>
              Simplify the onboarding process by showing how easy it is to
              start using CodeArena.
            </p>

            <div className="steps">
              <div className="step">
                <span className="num">01</span>
                <span className="line"></span>
                <h4>Sign Up</h4>
              </div>
              <div className="step">
                <span className="num">02</span>
                <span className="line"></span>
                <h4>Code and Learn</h4>
              </div>
              <div className="step">
                <span className="num">03</span>
                <span className="line"></span>
                <h4>Understand</h4>
              </div>
              <div className="step">
                <span className="num">04</span>
                <span className="line"></span>
                <h4>Practice</h4>
              </div>
              <div className="step">
                <span className="num">05</span>
                <span className="line"></span>
                <h4>Achieve</h4>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/*subscription and footer*/}

      <section className="subscribe-wrapper">

        {/* Decorative stars */}
        <div className="star top-left"></div>
        <div className="star top-right"></div>
        <div className="star bottom-left"></div>
        <div className="star bottom-right"></div>

        <div className="subscribe-box">
          <h2>Subscribe for our tips</h2>
          <p>
            Clearly communicate the benefits of subscribing, such as exclusive
            content.
          </p>

          <div className="subscribe-input">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
        {/* ================= (YOUR OTHER SECTIONS REMAIN SAME) ================= */}
        {/* FEATURES, TESTIMONIALS, BUILT FOR, HOW IT WORKS, SUBSCRIBE */}
        {/* (No changes made to those sections) */}

        {/* ================= FOOTER ================= */}
        <footer className="footer-wrapper">
          <div className="container">

            {/* TOP ROW */}
            <div className="row align-items-center footer-top">

              {/* LEFT LOGO */}
              <div className="col-12 col-lg-4 text-center text-lg-start mb-4 mb-lg-0">
                <div className="footer-brand">
                  <img
                    src="https://codegnan.com/wp-content/uploads/2025/04/cropped-Codegnan-Destination-New-Logo-e1745992388557.png"
                    alt="Codegnan"
                    className="footer-logo-img"
                  />
                  <div className="footer-logo-text">
                    <span className="footer-code">Code</span>
                    <span className="footer-arena">Arena</span>
                  </div>
                </div>
              </div>

              {/* CENTER NAV */}
              <div className="col-12 col-lg-4 text-center mb-4 mb-lg-0">
                <ul className="footer-nav">
                  <li onClick={() => navigate("/")}>Home</li>
                  <li onClick={() => navigate("/about")}>About Us</li>
                  <li>Prepare</li>
                  <li>Dashboard</li>
                </ul>
              </div>

              {/* RIGHT SOCIAL */}
              <div className="col-12 col-lg-4 text-center text-lg-end">
                <div className="footer-social">
                  <i className="bi bi-facebook"></i>
                  <i className="bi bi-twitter"></i>
                  <i className="bi bi-instagram"></i>
                  <i className="bi bi-youtube"></i>
                </div>
              </div>

            </div>

            <hr className="footer-line" />

            {/* BOTTOM ROW */}
            <div className="row align-items-center footer-bottom">
              <div className="col-12 col-md-6 text-center text-md-start mb-3 mb-md-0">
                <ul className="footer-links">
                  <li>Privacy Policy</li>
                  <li>Terms of Use</li>
                  <li>Legal</li>
                </ul>
              </div>

              <div className="col-12 col-md-6 text-center text-md-end">
                <p className="footer-copy">
                  © 2024 Codegnan Destination. All rights reserved.
                </p>
              </div>
            </div>

          </div>
        </footer>


        {/* Navigation arrows */}
        <div className="page-arrows">
          <button onClick={() => navigate("/previous")}>‹</button>
          <button onClick={() => navigate("/next")}>›</button>
        </div>

      </section>
    </>
  )
}
export default Home