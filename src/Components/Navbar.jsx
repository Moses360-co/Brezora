import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./styles/Navbar.scss";
import BrezoraLogo from "./BrezoraLogo.png";

import {
  FaHome,
  FaInfoCircle,
  FaConciergeBell,
  FaPhoneVolume,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { CiLocationOn } from "react-icons/ci";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // ========================================
  // SCROLL EFFECT
  // ========================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ========================================
  // CLOSE MENU WHEN PAGE CHANGES
  // ========================================

  useEffect(() => {
    setOpen(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  // ========================================
  // NAVIGATION
  // ========================================

  const handleNavigation = (path) => {
    setOpen(false);

    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    navigate(path);
  };

  // ========================================
  // CHECK ACTIVE PAGE
  // ========================================

  const isActive = (path) => {
    return location.pathname === path;
  };

  // ========================================
  // MOBILE MENU
  // ========================================

  const toggleMenu = () => {
    setOpen((previous) => !previous);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* ========================================
          MOBILE BACKDROP
      ======================================== */}

      <div
        className={`mobile-backdrop ${
          open ? "show" : ""
        }`}
        onClick={closeMenu}
      />

      {/* ========================================
          NAVBAR
      ======================================== */}

      <nav
        className={`navbar ${
          scrolled ? "scrolled" : ""
        }`}
      >
        {/* ========================================
            LOGO
        ======================================== */}

        <button
          type="button"
          className="brand"
          onClick={() => handleNavigation("/")}
          aria-label="Go to Brezora Home"
        >
          <div className="logo-glass">
            <img
              src={BrezoraLogo}
              alt="Brezora Cottage"
            />
          </div>

          <div className="brand-text">
            <h2>BREEZORA STAY</h2>
            <span>Stay Easy. Book Smart.</span>
          </div>
        </button>

        {/* ========================================
            NAVIGATION MENU
        ======================================== */}

        <ul
          className={`nav-menu ${
            open ? "open" : ""
          }`}
        >
          {/* HOME */}

          <li
            className={isActive("/") ? "active" : ""}
            onClick={() => handleNavigation("/")}
          >
            <FaHome />
            <span>Home</span>
          </li>

          {/* ABOUT */}

          <li
            className={
              isActive("/about") ? "active" : ""
            }
            onClick={() =>
              handleNavigation("/about")
            }
          >
            <FaInfoCircle />
            <span>About</span>
          </li>

          {/* SERVICES */}

          <li
            className={
              isActive("/services") ? "active" : ""
            }
            onClick={() =>
              handleNavigation("/services")
            }
          >
            <FaConciergeBell />
            <span>Services</span>
          </li>

          {/* CONTACT */}

          <li
            className={
              isActive("/contact") ? "active" : ""
            }
            onClick={() =>
              handleNavigation("/contact")
            }
          >
            <FaPhoneVolume />
            <span>Contact</span>
          </li>
        </ul>

        {/* ========================================
            RIGHT ACTIONS
        ======================================== */}

        <div className="nav-actions">
          {/* LOCATION */}

          <a
            href="https://www.google.com/maps/dir//No+7,+BreeZora+Stay,+suja+garden,+kodaikanal,+Attuvampatti,+Kodaikanal,+Tamil+Nadu+624101/@10.2658293,77.485112,17z/data=!4m18!1m8!3m7!1s0x3b076759176854dd:0x9e651e75d2f14746!2sBreeZora+Stay!8m2!3d10.2658757!4d77.4876395!15sCllCcmVlWm9yYSBTdGF5LCBObyA3LCBzdWphIGdhcmRlbiwga29kYWlrYW5hbCwgQXR0dXZhbXBhdHRpLCBLb2RhaWthbmFsLCBUYW1pbCBOYWR1IDYyNDEwMZIBEnByaXZhdGVfZ3Vlc3Rfcm9vbeABAA!16s%2Fg%2F11xl_8z5xh!4m8!1m0!1m5!1m1!1s0x3b076759176854dd:0x9e651e75d2f14746!2m2!1d77.4876395!2d10.2658757!3e0?hl=en&entry=ttu&g_ep=EgoyMDI2MDkyMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-icon"
            aria-label="Brezora Location"
            onClick={() => setOpen(false)}
          >
            <CiLocationOn />
          </a>

          {/* CALL */}

          <a
            href="tel:+916383254176"
            className="glass-icon call"
            aria-label="Call Brezora"
            onClick={() => setOpen(false)}
          >
            <FaPhoneVolume />
          </a>

          {/* MOBILE MENU */}

          <button
            type="button"
            className={`glass-menu-button ${
              open ? "active" : ""
            }`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span className="menu-icon">
              {open ? <FaTimes /> : <FaBars />}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;