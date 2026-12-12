import React from "react";
import "./styles/Services.scss";
import servicesData from "./servicesData";

function Services() {
  const getWhatsAppLink = (serviceTitle) => {
    const phone = servicesData.contact.phone;

    const message = `Hello Breezora, I am interested in ${serviceTitle}. Please share more details.`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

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
            {servicesData.header.description}
          </p>

          <div className="services-divider">
            <span></span>
          </div>
        </div>

        {/* Services Cards */}
        <div className="services-grid">

          {servicesData.services.map((service, index) => (

            <article
              className="service-card"
              key={service.id}
              style={{
                "--card-index": index,
              }}
            >

              {/* Card Header */}
              <div className="service-card-header">

                <span className="service-number">
                  {String(service.id).padStart(2, "0")}
                </span>

                <div className="service-icon">
                  {service.id === 1 && "🏡"}
                  {service.id === 2 && "🍽️"}
                  {service.id === 3 && "🚙"}
                  {service.id === 4 && "🏞️"}
                  {service.id === 5 && "🌄"}
                </div>

              </div>

              {/* Card Content */}
              <div className="service-card-content">

                <h2>{service.title}</h2>

                <p>{service.description}</p>

                {/* Price */}
                {service.price && (
                  <div className="service-price">
                    <span>Starting Price</span>
                    <strong>
                      ₹{service.price.toLocaleString("en-IN")}
                    </strong>
                  </div>
                )}

                {/* Places List */}
                {service.places && service.places.length > 0 && (
                  <div className="service-places">

                    <h3>
                      {service.id === 4
                        ? "Sightseeing Places"
                        : "Tour Places"}
                    </h3>

                    <ul>
                      {service.places.map((place, placeIndex) => (
                        <li key={placeIndex}>
                          <span>📍</span>
                          {place}
                        </li>
                      ))}
                    </ul>

                  </div>
                )}

              </div>

              {/* Card Footer */}
              <div className="service-card-footer">

                <span className="service-line"></span>

                <a
                  href={getWhatsAppLink(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-contact-btn"
                >
                  {service.buttonText || "Contact Us"}
                  <span>↗</span>
                </a>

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