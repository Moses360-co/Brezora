
import React, { useEffect, useRef, useState } from "react";

import "./styles/Home.scss";

import Vedio from "./Vedio";
import RoomDetails from "./RoomDetails";

import adventure from "../Music/adventure.mp3";

import CampfireImg from "../Components/images/Campfire.jpeg";
import BBQ from "../Components/images/bbq.jpeg";

import bgImage from "../assets/bg.jpg";

import { getRooms } from "../services/roomService";

// ========================================
// GOOGLE MAPS REVIEW LINK
// ========================================

const GOOGLE_REVIEW_LINK =
  "https://www.google.com/maps/place/BreeZora+Stay/@10.2781323,77.483412,18z/data=!4m18!1m9!3m8!1s0x3b076759176854dd:0x9e651e75d2f14746!2sBreeZora+Stay!8m2!3d10.2658757!4d77.4876395!9m1!1b1!16s%2Fg%2F11xl_8z5xh!3m7!1s0x3b076759176854dd:0x9e651e75d2f14746!8m2!3d10.2658757!4d77.4876395!9m1!1b1!16s%2Fg%2F11xl_8z5xh?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";

// ========================================
// SERVICES
// ========================================

const services = [
  {
    img: BBQ,
    title: "BBQ",
    desc: "Enjoy a tasty BBQ with our easy-to-use grill setup. Perfect for cooking and spending quality time with friends and family.",
    price: "₹ 1200",
    text: "BBQ service",
  },
  {
    img: CampfireImg,
    title: "Campfire",
    desc: "Relax around a warm campfire and enjoy a peaceful evening with family and friends.",
    price: "₹ 1500",
    text: "Campfire service",
  },
];

// ========================================
// GUEST REVIEWS
// ========================================

const reviews = [
  {
    id: 1,
    name: "handersonmoses360@gmail.com",
    rating: 5,
    date: "Recently",
    text: "Beautiful location with a peaceful atmosphere. A perfect place to relax and enjoy nature.",
    initial: "H",
  },
  {
    id: 2,
    name: "Happy Guest",
    rating: 5,
    date: "Recently",
    text: "Wonderful stay experience. The rooms were comfortable and the surroundings were amazing.",
    initial: "H",
  },
  {
    id: 3,
    name: "Verified Guest",
    rating: 5,
    date: "Recently",
    text: "Amazing hospitality and excellent service. Really enjoyed the entire experience.",
    initial: "V",
  },
  {
    id: 4,
    name: "Guest",
    rating: 5,
    date: "Recently",
    text: "A lovely place to spend quality time with family and friends. Highly recommended.",
    initial: "G",
  },
  {
    id: 5,
    name: "Happy Customer",
    rating: 5,
    date: "Recently",
    text: "Peaceful environment, beautiful views and a memorable experience. Would love to visit again.",
    initial: "H",
  },
];

// ========================================
// STAR COMPONENT
// ========================================

const Stars = ({ rating = 5 }) => (
  <div
    className="review-stars"
    aria-label={`${rating} out of 5 stars`}
  >
    {"★".repeat(rating)}
    {"☆".repeat(5 - rating)}
  </div>
);

// ========================================
// GOOGLE REVIEWS COMPONENT
// ========================================

function GoogleReviews() {
  const [activeReview, setActiveReview] = useState(0);

  const touchStartX = useRef(null);

  const currentReview = reviews[activeReview];

  // NEXT REVIEW

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  // PREVIOUS REVIEW

  const previousReview = () => {
    setActiveReview(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  // TOUCH START

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  // TOUCH END

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (Math.abs(difference) > 50) {
      difference > 0 ? nextReview() : previousReview();
    }

    touchStartX.current = null;
  };

  return (
    <section className="google-reviews-section">
      <div className="reviews-container">

        {/* HEADING */}

        <div className="reviews-heading">
          <span className="home-section-label">
            GUEST EXPERIENCES
          </span>

          <h2>What Our Guests Say</h2>

          <p>
            Every stay creates a beautiful memory.
            Discover the experiences shared by our guests.
          </p>
        </div>

        {/* GOOGLE RATING */}

        <div className="google-rating">
          <div className="google-logo">
            <span>G</span>oogle
          </div>

          <div className="rating-content">
            <div className="rating-number">
              5.0
              <Stars rating={5} />
            </div>

            <span>Guest Experience</span>
          </div>
        </div>

        {/* REVIEW SLIDER */}

        <div
          className="reviews-slider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* PREVIOUS BUTTON */}

          <button
            type="button"
            className="review-arrow"
            onClick={previousReview}
            aria-label="Previous review"
          >
            &#10094;
          </button>

          {/* REVIEW CARD */}

          <a
            href={GOOGLE_REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="review-card review-card-link"
            key={currentReview.id}
            aria-label="Read guest reviews on Google Maps"
          >
            <div className="review-profile">
              <div className="review-avatar">
                {currentReview.initial}
              </div>

              <div className="review-user">
                <h3>{currentReview.name}</h3>
                <span>{currentReview.date}</span>
              </div>

              <span className="google-small">G</span>
            </div>

            <Stars rating={currentReview.rating} />

            <p className="review-description">
              {currentReview.text}
            </p>

            <div className="review-footer">
              <span>Guest Review</span>
              <span>View on Google ↗</span>
            </div>
          </a>

          {/* NEXT BUTTON */}

          <button
            type="button"
            className="review-arrow"
            onClick={nextReview}
            aria-label="Next review"
          >
            &#10095;
          </button>
        </div>

        {/* REVIEW DOTS */}

        <div className="review-dots">
          {reviews.map((review, index) => (
            <button
              key={review.id}
              type="button"
              className={activeReview === index ? "active" : ""}
              onClick={() => setActiveReview(index)}
              aria-label={`Show review ${index + 1}`}
              aria-current={
                activeReview === index ? "true" : undefined
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}

// ========================================
// HOME COMPONENT
// ========================================

function Home() {
  const audioRef = useRef(null);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);

  // ========================================
  // LOAD ROOMS
  // ========================================

  const loadRooms = () => {
    try {
      const data = getRooms();

      const roomList = Array.isArray(data) ? data : [];

      setRooms(roomList);

      return roomList;
    } catch (error) {
      console.error("Unable to load rooms:", error);
      setRooms([]);

      return [];
    }
  };

  // ========================================
  // ROOM UPDATE LISTENER
  // ========================================

  useEffect(() => {
    loadRooms();

    const handleRoomUpdate = () => {
      const updatedRooms = loadRooms();

      // Update the currently selected room too
      setSelectedRoom((previousRoom) => {
        if (!previousRoom) return null;

        return (
          updatedRooms.find(
            (room) => room.id === previousRoom.id
          ) || null
        );
      });
    };

    window.addEventListener("roomsUpdated", handleRoomUpdate);

    return () => {
      window.removeEventListener(
        "roomsUpdated",
        handleRoomUpdate
      );
    };
  }, []);

  // ========================================
  // AUDIO CLEANUP
  // ========================================

  useEffect(() => {
    const audioElement = audioRef.current;

    return () => {
      if (audioElement) {
        audioElement.pause();
      }
    };
  }, []);

  // ========================================
  // BACKGROUND MUSIC
  // ========================================

  const toggleSound = async (event) => {
    event.stopPropagation();

    const audio = audioRef.current;

    if (!audio) return;

    if (soundEnabled) {
      audio.pause();
      setSoundEnabled(false);
      return;
    }

    try {
      await audio.play();
      setSoundEnabled(true);
    } catch (error) {
      console.error("Audio playback blocked:", error);
      setSoundEnabled(false);
    }
  };

  // ========================================
  // VIEW ROOM DETAILS
  // ========================================

  const handleViewDetails = (room) => {
    setSelectedRoom(room);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // BACK TO ROOM LIST
  // ========================================

  const handleBack = () => {
    setSelectedRoom(null);

    loadRooms();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // FORMAT ROOM PRICE
  // ========================================

  const formatPrice = (price) => {
    if (
      price === null ||
      price === undefined ||
      price === ""
    ) {
      return "Contact Us";
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice)) {
      return String(price);
    }

    return `₹${numericPrice.toLocaleString("en-IN")}`;
  };

  // ========================================
  // WHATSAPP SERVICE LINK
  // ========================================

  const getWhatsAppLink = (serviceText) => {
    const message = `Hello Brezora, I am interested in ${serviceText}.`;

    return `https://wa.me/918124582703?text=${encodeURIComponent(
      message
    )}`;
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      {/* BACKGROUND MUSIC */}

      <audio
        ref={audioRef}
        loop
        preload="none"
        onPause={() => setSoundEnabled(false)}
        onPlay={() => setSoundEnabled(true)}
      >
        <source src={adventure} type="audio/mpeg" />
      </audio>

      {/* MUSIC CONTROL */}

      <button
        type="button"
        className={`music-control ${
          soundEnabled ? "active" : ""
        }`}
        onClick={toggleSound}
        aria-label={
          soundEnabled
            ? "Pause background music"
            : "Play background music"
        }
        aria-pressed={soundEnabled}
      >
        <span className="music-icon">
          {soundEnabled ? "🔊" : "🎵"}
        </span>

        <span className="music-content">
          <span className="music-title">
            {soundEnabled ? "Music On" : "Play Music"}
          </span>

          <span className="music-subtitle">
            {soundEnabled
              ? "Brezora ambience"
              : "Tap to start"}
          </span>
        </span>

        <span className="music-bars" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </span>
      </button>

      {/* MAIN HOME */}

      <section
        className="room-container"
        style={{
          backgroundImage: `url("${bgImage}")`,
        }}
      >
        <div className="home-overlay">

          {selectedRoom ? (
            <div className="room-details-wrapper">
              <RoomDetails
                room={selectedRoom}
                onBack={handleBack}
              />
            </div>
          ) : (
            <>
              {/* GOOGLE REVIEWS */}

              <GoogleReviews />

              {/* ROOM LIST */}

              <section className="room-list">
                <div className="room-heading">
                  <span className="home-section-label">
                    BREZORA
                  </span>

                  <h1>Stay at Brezora</h1>

                  <p>
                    Discover comfortable rooms and beautiful villas
                    for your perfect stay.
                  </p>
                </div>

                {rooms.length === 0 ? (
                  <div className="no-rooms">
                    <div className="no-rooms-icon">
                      🏡
                    </div>

                    <h2>No rooms available</h2>

                    <p>Please check again later.</p>
                  </div>
                ) : (
                  <div className="rooms-grid">
                    {rooms.map((room) => {
                      const isUnavailable =
                        room.available === false;

                      return (
                        <article
                          className={`room-card ${
                            isUnavailable
                              ? "room-unavailable"
                              : ""
                          }`}
                          key={room.id}
                        >
                          {/* ROOM IMAGE */}

                          <div className="room-image">
                            {room.image ? (
                              <img
                                src={room.image}
                                alt={room.title || "Brezora room"}
                                loading="lazy"
                              />
                            ) : (
                              <div className="room-image-placeholder">
                                <span>🏡</span>
                                <p>Brezora</p>
                              </div>
                            )}

                            {/* AVAILABILITY */}

                            <div
                              className={`availability-badge ${
                                isUnavailable
                                  ? "unavailable"
                                  : "available"
                              }`}
                            >
                              {isUnavailable
                                ? "Already Booked"
                                : "Available"}
                            </div>
                          </div>

                          {/* ROOM INFORMATION */}

                          <div className="room-info">
                            <h2>{room.title}</h2>

                            <p className="room-description">
                              {room.desc}
                            </p>

                            <div className="room-meta">
                              <span>
                                {room.time || "10:00 AM"}
                              </span>

                              <span>
                                {formatPrice(room.price)}
                              </span>
                            </div>

                            {!isUnavailable && (
                              <button
                                type="button"
                                className="view-room-btn"
                                onClick={() =>
                                  handleViewDetails(room)
                                }
                              >
                                View Room Details

                                <span aria-hidden="true">
                                  →
                                </span>
                              </button>
                            )}

                            {isUnavailable && (
                              <div className="booked-message">
                                This room is already booked.
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* SERVICES */}

              <section className="services-section">
                <div className="services-heading">
                  <span className="home-section-label">
                    EXPERIENCES
                  </span>

                  <h2>Our Services</h2>

                  <p>
                    Make your stay at Brezora even more memorable.
                  </p>
                </div>

                <div className="services-grid">
                  {services.map((service) => (
                    <article
                      className="service-card"
                      key={service.title}
                    >
                      {/* SERVICE IMAGE */}

                      <div className="service-image">
                        <img
                          src={service.img}
                          alt={service.title}
                          loading="lazy"
                        />

                        <span className="service-image-label">
                          Brezora Experience
                        </span>
                      </div>

                      {/* SERVICE INFORMATION */}

                      <div className="service-info">
                        <h3>{service.title}</h3>

                        <p>{service.desc}</p>

                        <div className="service-bottom">
                          <strong>{service.price}</strong>

                          <a
                            href={getWhatsAppLink(service.text)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="service-whatsapp"
                            aria-label={`Book ${service.title} through WhatsApp`}
                          >
                            WhatsApp

                            <span aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* VIDEO SECTION */}

              <section className="home-video-section">
                <Vedio />
              </section>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
