
import React from "react";
import "./styles/About.scss";
import bgImage from "../assets/bg.jpg";

const About = () => {
  const features = [
    "Handpicked comfortable cottages",
    "Simple and secure booking",
    "Peaceful nature stay experience",
    "Friendly customer support",
  ];

  return (
    <section
      className="about"
      style={{ backgroundImage: `url("${bgImage}")` }}
    >
      <div className="about-overlay">

        <div className="about-container">

          {/* HEADER */}
          <header className="about-header">
            <span className="about-badge">
              ABOUT BREZORA
            </span>

            <h2>
              Your Peaceful Stay,
              <span>Beautifully Simplified.</span>
            </h2>

            <p>
              Brezora is a cottage booking platform offering
              simple, seamless, and comfortable stay experiences
              for peaceful vacations.
            </p>
          </header>

          {/* CONTENT */}
          <div className="about-content">

            {/* ABOUT CARD */}
            <article className="about-text glass-card">

              <div className="card-icon" aria-hidden="true">
                🏡
              </div>

              <h3>Comfort Meets Nature</h3>

              <p>
                We connect travelers with carefully selected
                cottages designed for comfort, relaxation,
                and memorable stays.
              </p>

              <p>
                Our mission is to make booking easy while
                ensuring a warm and homely experience
                for every guest.
              </p>

              <div className="about-card-line"></div>

            </article>

            {/* FEATURES CARD */}
            <article className="about-features glass-card">

              <div className="card-icon" aria-hidden="true">
                ✨
              </div>

              <h3>Why Choose Brezora?</h3>

              <ul>
                {features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon" aria-hidden="true">
                      ✓
                    </span>

                    <p>{feature}</p>
                  </li>
                ))}
              </ul>

            </article>

          </div>

          {/* BOTTOM LABEL */}
          <div className="about-bottom">
            <span></span>
            <p>Experience Comfort. Discover Nature.</p>
            <span></span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
