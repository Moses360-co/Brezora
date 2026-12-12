
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import "./styles/RoomDetails.scss";

function RoomDetails({ room, onBack }) {
  const [currentImage, setCurrentImage] = useState(0);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // =========================================
  // ROOM IMAGES
  // =========================================

  const images = useMemo(() => {
    if (Array.isArray(room?.gallery) && room.gallery.length > 0) {
      return room.gallery.filter(Boolean);
    }

    return room?.image ? [room.image] : [];
  }, [room?.gallery, room?.image]);

  // =========================================
  // RESET SLIDER WHEN ROOM CHANGES
  // =========================================

  useEffect(() => {
    setCurrentImage(0);
  }, [room?.id, room?.title]);

  // =========================================
  // KEEP IMAGE INDEX VALID
  // =========================================

  useEffect(() => {
    if (currentImage >= images.length) {
      setCurrentImage(0);
    }
  }, [currentImage, images.length]);

  // =========================================
  // NEXT IMAGE
  // =========================================

  const nextImage = useCallback(() => {
    if (images.length <= 1) return;

    setCurrentImage((previous) =>
      previous >= images.length - 1 ? 0 : previous + 1
    );
  }, [images.length]);

  // =========================================
  // PREVIOUS IMAGE
  // =========================================

  const previousImage = useCallback(() => {
    if (images.length <= 1) return;

    setCurrentImage((previous) =>
      previous <= 0 ? images.length - 1 : previous - 1
    );
  }, [images.length]);

  // =========================================
  // AUTO IMAGE SLIDER
  // =========================================

  useEffect(() => {
    if (images.length <= 1) return undefined;

    const interval = setInterval(() => {
      setCurrentImage((previous) =>
        previous >= images.length - 1 ? 0 : previous + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [room?.id, images.length]);

  // =========================================
  // SELECT IMAGE
  // =========================================

  const selectImage = (index) => {
    if (index < 0 || index >= images.length) return;

    setCurrentImage(index);
  };

  // =========================================
  // TOUCH / SWIPE
  // =========================================

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    touchEndX.current = null;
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

    const distance = touchStartX.current - touchEndX.current;
    const minimumSwipeDistance = 50;

    if (distance > minimumSwipeDistance) {
      nextImage();
    } else if (distance < -minimumSwipeDistance) {
      previousImage();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // =========================================
  // WHATSAPP
  // =========================================

  const whatsappMessage = `Hello Brezora, I am interested in ${room?.title}. Please provide more details.`;

  const whatsappUrl = `https://wa.me/916383254176?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // =========================================
  // ROOM AVAILABILITY
  // =========================================

  const isUnavailable = room?.available === false;

  // =========================================
  // ROOM PRICE
  // =========================================

  const roomPrice =
    room?.price !== null &&
    room?.price !== undefined &&
    room?.price !== ""
      ? Number(room.price)
      : null;

  const formattedPrice =
    roomPrice !== null && Number.isFinite(roomPrice)
      ? `₹${roomPrice.toLocaleString("en-IN")}`
      : "Contact Us";

  // =========================================
  // ROOM NOT FOUND
  // =========================================

  if (!room) {
    return (
      <section className="room-details">
        <div className="room-details-overlay">
          <div className="room-details-empty">
            <div className="empty-icon">🏡</div>

            <span className="empty-label">
              BREZORA COTTAGE
            </span>

            <h2>Room Not Found</h2>

            <p>
              The room you are looking for is currently unavailable.
            </p>

            <button
              type="button"
              className="back-room-btn"
              onClick={onBack}
            >
              <span className="back-arrow">←</span>
              Back to Rooms
            </button>
          </div>
        </div>
      </section>
    );
  }

  // =========================================
  // MAIN RENDER
  // =========================================

  return (
    <section className="room-details">
      <div className="room-details-overlay">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="back-room-btn"
          onClick={onBack}
        >
          <span className="back-arrow">←</span>
          <span>Back to Home</span>
        </button>

        {/* MAIN CONTENT */}

        <div className="room-details-container">

          {/* IMAGE GALLERY */}

          <div className="room-gallery glass-card">

            {images.length > 0 ? (
              <>
                <div
                  className="main-room-image"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  aria-label="Room image gallery"
                >

                  {/* IMAGE SLIDER */}

                  <div className="room-image-slider">
                    {images.map((image, index) => (
                      <img
                        key={`${room.id || room.title}-${index}`}
                        className={
                          index === currentImage
                            ? "room-slide active"
                            : "room-slide"
                        }
                        src={image}
                        alt={`${room.title || "Brezora room"} - View ${
                          index + 1
                        }`}
                        draggable="false"
                      />
                    ))}
                  </div>

                  <div className="image-overlay" />

                  {/* AVAILABILITY */}

                  <div
                    className={`room-status ${
                      isUnavailable ? "unavailable" : "available"
                    }`}
                  >
                    <span className="status-dot" />

                    {isUnavailable ? "Already Booked" : "Available"}
                  </div>

                  {/* PREVIOUS BUTTON */}

                  {images.length > 1 && (
                    <button
                      type="button"
                      className="slider-btn slider-prev"
                      onClick={previousImage}
                      aria-label="Previous image"
                    >
                      ‹
                    </button>
                  )}

                  {/* NEXT BUTTON */}

                  {images.length > 1 && (
                    <button
                      type="button"
                      className="slider-btn slider-next"
                      onClick={nextImage}
                      aria-label="Next image"
                    >
                      ›
                    </button>
                  )}

                  {/* IMAGE COUNTER */}

                  {images.length > 1 && (
                    <div className="image-counter">
                      <strong>{currentImage + 1}</strong>
                      <span>/</span>
                      <span>{images.length}</span>
                    </div>
                  )}

                  {/* SLIDER DOTS */}

                  {images.length > 1 && (
                    <div className="slider-dots">
                      {images.map((_, index) => (
                        <button
                          type="button"
                          key={index}
                          className={
                            currentImage === index
                              ? "slider-dot active"
                              : "slider-dot"
                          }
                          onClick={() => selectImage(index)}
                          aria-label={`Go to view ${index + 1}`}
                          aria-current={
                            currentImage === index ? "true" : undefined
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* THUMBNAILS */}

                {images.length > 1 && (
                  <div className="room-thumbnails">
                    {images.map((image, index) => (
                      <button
                        type="button"
                        key={`thumbnail-${index}`}
                        className={`thumbnail ${
                          currentImage === index ? "active" : ""
                        }`}
                        onClick={() => selectImage(index)}
                        aria-label={`View room angle ${index + 1}`}
                      >
                        <img
                          src={image}
                          alt={`${room.title || "Brezora room"} - thumbnail ${
                            index + 1
                          }`}
                          draggable="false"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="no-room-image">
                <div className="no-image-icon">🏡</div>
                <h3>Brezora</h3>
                <p>No images available</p>
              </div>
            )}

          </div>

          {/* ROOM INFORMATION */}

          <div className="room-details-info glass-card">

            <span className="room-property">
              BREZORA COTTAGE
            </span>

            <h1>{room.title}</h1>

            {/* STATUS */}

            <div
              className={`details-status ${
                isUnavailable ? "unavailable" : "available"
              }`}
            >
              <span className="status-dot" />

              {isUnavailable ? "Already Booked" : "Available"}
            </div>

            {/* DESCRIPTION */}

            <div className="room-description">
              <h3>About This Room</h3>

              <p>
                {room.desc ||
                  "Enjoy a comfortable and memorable stay at Brezora Cottage."}
              </p>
            </div>

            {/* ROOM INFORMATION */}

            <div className="room-info-grid">

              {/* PRICE */}

              <div className="info-box">
                <div className="info-icon">₹</div>

                <div className="info-content">
                  <small>Price</small>
                  <strong>{formattedPrice}</strong>
                </div>
              </div>

              {/* CHECK-OUT */}

              <div className="info-box">
                <div className="info-icon">⌚</div>

                <div className="info-content">
                  <small>Check-out</small>
                  <strong>{room.time || "10:00 AM"}</strong>
                </div>
              </div>

              {/* PROPERTY */}

              <div className="info-box">
                <div className="info-icon">⌂</div>

                <div className="info-content">
                  <small>Property</small>
                  <strong>Brezora</strong>
                </div>
              </div>

            </div>

            {/* BOOKED MESSAGE */}

            {isUnavailable && (
              <div className="booked-message">
                <div className="booked-icon">!</div>

                <div>
                  <h3>Room Currently Unavailable</h3>

                  <p>
                    This room is already booked. Please contact us
                    to check other available rooms.
                  </p>
                </div>
              </div>
            )}

            {/* CONTACT */}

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
                  <span>💬</span>
                  WhatsApp
                </a>

                {/* CALL */}

                <a
                  href="tel:+916383254176"
                  className="call-btn"
                >
                  <span>📞</span>
                  Call Now
                </a>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default RoomDetails;
