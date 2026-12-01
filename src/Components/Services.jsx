import React from "react";
import "./styles/Services.scss";

function Services() {
  const services = [
    {
      icon: "🏡",
      title: "Comfortable Accommodation",
      description:
        "Enjoy comfortable rooms and spacious villas designed for a relaxing and memorable stay.",
      number: "01",
    },
    {
      icon: "🛏️",
      title: "Premium Rooms",
      description:
        "Experience beautifully maintained rooms with comfortable interiors and essential facilities.",
      number: "02",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Villas",
      description:
        "Spacious 2BHK and 3BHK villas suitable for families, friends, and group stays.",
      number: "03",
    },
    {
      icon: "📞",
      title: "Booking Assistance",
      description:
        "Contact our team for room availability, reservations, and personalized booking assistance.",
      number: "04",
    },
  ];

  return (
    <section className="services-page">
      <div className="services-overlay"></div>

      <div className="services-container">

        {/* Heading */}

        <div className="services-heading">

          <span className="services-subtitle">
            BREZORA STAYS
          </span>

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Everything you need for a comfortable,
            relaxing, and memorable stay.
          </p>

          <div className="services-divider">
            <span></span>
          </div>

        </div>

        {/* Services Cards */}

        <div className="services-grid">

          {services.map((service, index) => (

            <article
              className="service-card"
              key={service.number}
              style={{
                "--card-index": index,
              }}
            >

              <div className="service-card-header">

                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  {service.icon}
                </div>

              </div>

              <div className="service-card-content">

                <h2>
                  {service.title}
                </h2>

                <p>
                  {service.description}
                </p>

              </div>

              <div className="service-card-footer">

                <span className="service-line"></span>

                <span className="service-arrow">
                  ↗
                </span>

              </div>

            </article>

          ))}

        </div>

        {/* Footer */}

        <div className="services-bottom">

          <span>BREZORA</span>

          <p>
            Comfort · Care · Memorable Stays
          </p>

        </div>

      </div>
    </section>
  );
}

export default Services;