import React from "react";

import {
  CiLocationOn,
  CiFacebook,
} from "react-icons/ci";

import {
  IoLogoInstagram,
} from "react-icons/io";

import "./styles/Footer.scss";

import bgImage from "../assets/footerbg.jpg";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="footer"
      style={{ backgroundImage: `url("${bgImage}")` }}
    >
      <div className="footer-overlay">

        {/* FOOTER GRID */}
        <div className="footer-grid">

          {/* ABOUT */}
          <div className="footer-card footer-about">

            <div className="footer-brand">
              <span className="footer-brand-icon">
                🏡
              </span>

              <h3>BreZora</h3>
            </div>

            <p>
              A peaceful cottage stay designed for comfort
              and relaxation. Surrounded by nature with
              modern amenities for a memorable experience.
            </p>

            <div className="footer-tagline">
              Experience Comfort. Discover Nature.
            </div>

          </div>


          {/* ADDRESS */}
          <div className="footer-card footer-address">

            <div className="footer-heading-icon">
              <CiLocationOn />
            </div>

            <h3>Our Location</h3>

            <p>
              BreZora Stay
              <br />
              Bharathinagar
              <br />
              Tamil Nadu - 624101
              <br />
              India
            </p>

            <a
              href="https://www.google.com/maps/dir/9.9248537,78.1450406/10.2657783,77.487645/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-location-link"
            >
              Get Directions
              <span>↗</span>
            </a>

          </div>


          {/* SOCIAL MEDIA */}
          <div className="footer-card footer-social-card">

            <div className="footer-heading-icon">
              ✨
            </div>

            <h3>Follow Us</h3>

            <p>
              Stay connected with BreZora and discover
              more about our peaceful stays.
            </p>

            <div className="footer-social">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook"
              >
                <span className="social-icon">
                  <CiFacebook />
                </span>

                <span>Facebook</span>

                <span className="social-arrow">↗</span>
              </a>


              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram"
              >
                <span className="social-icon">
                  <IoLogoInstagram />
                </span>

                <span>Instagram</span>

                <span className="social-arrow">↗</span>
              </a>


              <a
                href="https://www.google.com/maps/dir/9.9248537,78.1450406/10.2657783,77.487645/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find our location"
              >
                <span className="social-icon">
                  <CiLocationOn />
                </span>

                <span>Location</span>

                <span className="social-arrow">↗</span>
              </a>

            </div>

          </div>

        </div>


        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">

          <div className="footer-bottom-line"></div>

          <p>
            © {currentYear} <span>BreZora</span>.
            All rights reserved.
          </p>

          <p className="footer-bottom-text">
            Made with <span>♥</span> for memorable stays.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;