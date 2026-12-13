import React, { useEffect, useRef, useState } from "react";
import "./styles/RoomDetails.scss";

function RoomDetails({ room, onBack }) {
  const [currentImage, setCurrentImage] = useState(0);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Reset slider when room changes
  useEffect(() => {
    setCurrentImage(0);
    touchStartX.current = null;
    touchEndX.current = null;
  }, [room]);

  // Room not found
  if (!room) {
    return (
      <section className="room-details">
        <div className="room-details-empty">
          <h2>Room Not Found</h2>

          <button type="button" onClick={onBack}>
            ← Back to Rooms
          </button>
        </div>
      </section>
    );
  }

  // Room images
  const images =
    room.gallery?.length > 0
      ? room.gallery
      : room.image
      ? [room.image]
      : [];

  // Format price
  const formatPrice = (price) => {
    if (price === undefined || price === null || price === "") {
      return "Price unavailable";
    }

    if (typeof price === "string" && price.includes("₹")) {
      return price;
    }

    const numericPrice = Number(
      String(price).replace(/[^\d.]/g, "")
    );

    if (Number.isNaN(numericPrice)) {
      return price;
    }

    return `₹${numericPrice.toLocaleString("en-IN")} / Day`;
  };

  // Next image
  const nextImage = () => {
    if (images.length <= 1) return;

    setCurrentImage((previous) =>
      previous >= images.length - 1 ? 0 : previous + 1
    );
  };

  // Previous image
  const previousImage = () => {
    if (images.length <= 1) return;

    setCurrentImage((previous) =>
      previous <= 0 ? images.length - 1 : previous - 1
    );
  };

  // Select thumbnail
  const selectImage = (index) => {
    setCurrentImage(index);
  };

  // Mobile touch events
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    ) {
      return;
    }

    const distance =
      touchStartX.current - touchEndX.current;

    const minimumSwipeDistance = 50;

    if (distance > minimumSwipeDistance) {
      nextImage();
    } else if (distance < -minimumSwipeDistance) {
      previousImage();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // WhatsApp booking
  const whatsappMessage = `Hello Brezora, I am interested in ${room.title}. Please provide more details about availability and booking.`;

  const whatsappUrl =
    `https://wa.me/918124582703?text=` +
    encodeURIComponent(whatsappMessage);

  return (
    <section className="room-details">

      {/* BACK BUTTON */}
      <button
        type="button"
        className="back-room-btn"
        onClick={onBack}
      >
        ← Back to Rooms
      </button>

      <div className="room-details-container">

        {/* =================================
            ROOM IMAGE GALLERY
        ================================= */}

        <div className="room-gallery">

          {images.length > 0 ? (
            <>
              {/* MAIN IMAGE */}
              <div
                className="main-room-image"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={images[currentImage]}
                  alt={`${room.title} ${currentImage + 1}`}
                  draggable="false"
                />

                {/* AVAILABILITY */}
                <span
                  className={`room-status ${
                    room.available === false
                      ? "unavailable"
                      : "available"
                  }`}
                >
                  {room.available === false
                    ? "Already Booked"
                    : "Available"}
                </span>

                {/* PREVIOUS */}
                {images.length > 1 && (
                  <button
                    type="button"
                    className="slider-btn slider-prev"
                    onClick={previousImage}
                    aria-label="Previous image"
                  >
                    ❮
                  </button>
                )}

                {/* NEXT */}
                {images.length > 1 && (
                  <button
                    type="button"
                    className="slider-btn slider-next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    ❯
                  </button>
                )}

                {/* IMAGE COUNTER */}
                {images.length > 1 && (
                  <div className="image-counter">
                    {currentImage + 1} / {images.length}
                  </div>
                )}
              </div>

              {/* IMAGE THUMBNAILS */}
              {images.length > 1 && (
                <div className="room-thumbnails">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={`${image}-${index}`}
                      className={`thumbnail ${
                        currentImage === index ? "active" : ""
                      }`}
                      onClick={() => selectImage(index)}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${room.title} thumbnail ${index + 1}`}
                        draggable="false"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* NO IMAGE */
            <div className="no-room-image">
              <span>🏡</span>
              <p>No images available</p>
            </div>
          )}
        </div>

        {/* =================================
            ROOM INFORMATION
        ================================= */}

        <div className="room-details-info">

          {/* PROPERTY */}
          <p className="room-property">
            BREZORA
          </p>

          {/* ROOM TITLE */}
          <h1>
            {room.title || room.name || "Room Details"}
          </h1>

          {/* AVAILABILITY */}
          <div
            className={`details-status ${
              room.available === false
                ? "unavailable"
                : "available"
            }`}
          >
            <span>●</span>

            {room.available === false
              ? " Already Booked"
              : " Available"}
          </div>

          {/* ROOM DESCRIPTION */}
          <div className="room-description">
            <h3>About This Room</h3>

            <p>
              {room.desc ||
                room.description ||
                "Enjoy a comfortable and memorable stay at Brezora."}
            </p>
          </div>

          {/* ROOM INFORMATION GRID */}
          <div className="room-info-grid">

            {/* PRICE */}
            <div className="info-box">
              <span className="info-icon">
                💰
              </span>

              <div>
                <small>Price</small>

                <strong>
                  {formatPrice(room.price)}
                </strong>
              </div>
            </div>

            {/* CHECK OUT */}
            <div className="info-box">
              <span className="info-icon">
                🕙
              </span>

              <div>
                <small>Check-out</small>

                <strong>
                  {room.time || "Contact us"}
                </strong>
              </div>
            </div>

            {/* PROPERTY */}
            <div className="info-box">
              <span className="info-icon">
                🏡
              </span>

              <div>
                <small>Property</small>

                <strong>
                  Brezora
                </strong>
              </div>
            </div>
          </div>

          {/* ROOM FACILITIES */}
          {room.facilities?.length > 0 && (
            <div className="room-description">
              <h3>Room Facilities</h3>

              <div className="room-facilities">
                {room.facilities.map((facility, index) => (
                  <span key={index}>
                    ✓ {facility}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* UNAVAILABLE MESSAGE */}
          {room.available === false && (
            <div className="booked-message">
              <h3>Room Currently Unavailable</h3>

              <p>
                This room is currently booked.
                Please contact us to check other available rooms.
              </p>
            </div>
          )}

          {/* CONTACT SECTION */}
          <div className="room-contact">
            <h3>Interested in this room?</h3>

            <p>
              Contact Brezora for booking and availability
              information.
            </p>

            <div className="room-contact-buttons">

              {/* WHATSAPP */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                💬 WhatsApp
              </a>

              {/* CALL */}
              <a
                href="tel:+918124582703"
                className="call-btn"
              >
                📞 Call Now
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default RoomDetails;