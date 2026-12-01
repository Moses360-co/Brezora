import React, { useState } from "react";
import "./styles/Contact.scss";
import bgImage from "../assets/bg.jpg";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzrgyT6egHZPQJPp_mUGhNcEQ8ug1Vb3VW_zwIm6lUED6D1BXhyiH8Cx6gRmHhcHQyXjw/exec";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const onlyNumbers = value.replace(/\D/g, "").slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        phone: onlyNumbers,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setStatus({
      type: "",
      message: "",
    });
  };

  // Submit contact form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit phone number.",
      });
      return;
    }

    setLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your message.");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been submitted successfully.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          "Unable to confirm your message. Please try again or contact us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="contact"
      style={{ backgroundImage: `url("${bgImage}")` }}
    >
      <div className="contact-overlay">

        <div className="contact-container">

          {/* HEADER */}
          <header className="contact-header">

            <span className="contact-badge">
              GET IN TOUCH
            </span>

            <h2>
              Let's Start a
              <span>Conversation.</span>
            </h2>

            <p>
              Have questions or need help with your booking?
              We're always happy to hear from you.
              Send us a message and our team will get back to you.
            </p>

          </header>

          {/* CONTACT CONTENT */}
          <div className="contact-content">

            {/* CONTACT INFORMATION */}
            <div className="contact-info glass-card">

              <div className="contact-card-icon">
                💬
              </div>

              <h3>Get in Touch</h3>

              <p className="contact-description">
                We'd love to help you plan your perfect stay.
                Reach out to us using the contact details below.
              </p>

              <div className="contact-details">

                <a
                  href="mailto:support@brezora.com"
                  className="contact-detail-item"
                >
                  <span className="detail-icon">✉️</span>

                  <div>
                    <small>Email Address</small>
                    <p>support@brezora.com</p>
                  </div>
                </a>

                <a
                  href="tel:+916383254176"
                  className="contact-detail-item"
                >
                  <span className="detail-icon">📞</span>

                  <div>
                    <small>Phone Number</small>
                    <p>+91 6383254176</p>
                  </div>
                </a>

                <div className="contact-detail-item">
                  <span className="detail-icon">📍</span>

                  <div>
                    <small>Our Location</small>
                    <p>India</p>
                  </div>
                </div>

              </div>

              <div className="contact-info-footer">
                <span className="online-dot"></span>
                We're here to help you!
              </div>

            </div>

            {/* CONTACT FORM */}
            <form
              className="contact-form glass-card"
              onSubmit={handleSubmit}
            >

              <div className="form-heading">
                <div className="contact-card-icon">
                  ✨
                </div>

                <div>
                  <h3>Send Us a Message</h3>
                  <p>Fill in the details below.</p>
                </div>
              </div>

              {/* NAME */}
              <div className="form-group">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  disabled={loading}
                />
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  disabled={loading}
                />
              </div>

              {/* PHONE */}
              <div className="form-group">
                <label htmlFor="contact-phone">
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your 10-digit number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  disabled={loading}
                />

                <small className="input-hint">
                  {formData.phone.length}/10 digits
                </small>
              </div>

              {/* MESSAGE */}
              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  disabled={loading}
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="button-spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <span className="button-arrow">↗</span>
                  </>
                )}
              </button>

              {/* STATUS MESSAGE */}
              {status.message && (
                <div
                  className={`form-status ${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  <span>
                    {status.type === "success" ? "✓" : "!"}
                  </span>

                  {status.message}
                </div>
              )}

              <p className="form-footer">
                Your information is used only to respond to your enquiry.
              </p>

            </form>

          </div>

          {/* BOTTOM TEXT */}
          <div className="contact-bottom">
            <span></span>
            <p>Experience Comfort. Discover Brezora.</p>
            <span></span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;