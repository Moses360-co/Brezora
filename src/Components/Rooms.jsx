import React, { useEffect, useState } from "react";

import { getAvailableRooms } from "../services/roomService";

import "./styles/Rooms.scss";

function Rooms({ onRoomSelect }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================================
  // LOAD AVAILABLE ROOMS
  // =========================================

  useEffect(() => {
    const loadRooms = () => {
      try {
        const availableRooms = getAvailableRooms();

        setRooms(
          Array.isArray(availableRooms)
            ? availableRooms.filter(Boolean)
            : []
        );
      } catch (error) {
        console.error("Error loading rooms:", error);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };

    loadRooms();

    // Listen for room availability updates.
    window.addEventListener("roomsUpdated", loadRooms);

    return () => {
      window.removeEventListener("roomsUpdated", loadRooms);
    };
  }, []);

  // =========================================
  // OPEN ROOM DETAILS
  // =========================================

  const handleRoomSelect = (room) => {
    if (typeof onRoomSelect === "function") {
      onRoomSelect(room);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <section className="rooms-section">
        <div className="rooms-loading">
          <div className="loading-spinner" />
          <p>Finding your perfect stay...</p>
        </div>
      </section>
    );
  }

  // =========================================
  // MAIN RENDER
  // =========================================

  return (
    <section className="rooms-section" id="rooms">

      {/* SECTION HEADING */}

      <div className="rooms-heading">
        <span className="rooms-eyebrow">
          BREZORA COTTAGE
        </span>

        <h1>
          Discover Your Perfect Stay
        </h1>

        <p>
          Explore our comfortable rooms and find the
          perfect space for your memorable getaway.
        </p>

        <div className="heading-decoration">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* EMPTY ROOMS */}

      {rooms.length === 0 ? (
        <div className="no-rooms">

          <div className="no-rooms-icon">
            🏡
          </div>

          <span className="empty-eyebrow">
            BREZORA COTTAGE
          </span>

          <h2>No Rooms Available</h2>

          <p>
            All our rooms are currently unavailable.
            Please check again later.
          </p>

        </div>
      ) : (

        /* ROOM GRID */

        <div className="rooms-grid">

          {rooms.map((room, index) => {
            const roomName =
              room.title || room.name || "Comfortable Room";

            const roomDescription =
              room.desc ||
              room.description ||
              "Enjoy a comfortable and memorable stay at Brezora Cottage.";

            const roomImage =
              room.image ||
              (Array.isArray(room.gallery)
                ? room.gallery[0]
                : "");

            const facilities = Array.isArray(room.facilities)
              ? room.facilities
              : [];

            const roomAvailable = room.available !== false;

            return (
              <article
                className="room-card"
                key={room.id || `room-${index}`}
                style={{
                  "--card-index": index,
                }}
              >

                {/* ROOM IMAGE */}

                <div className="room-image">

                  {roomImage ? (
                    <img
                      src={roomImage}
                      alt={roomName}
                      loading="lazy"
                    />
                  ) : (
                    <div className="room-image-placeholder">
                      <span>🏡</span>
                      <p>Brezora Cottage</p>
                    </div>
                  )}

                  {/* IMAGE OVERLAY */}

                  <div className="room-image-overlay" />

                  {/* AVAILABILITY */}

                  <span
                    className={`room-status ${
                      roomAvailable
                        ? "available"
                        : "unavailable"
                    }`}
                  >
                    <span className="status-dot" />

                    {roomAvailable
                      ? "Available"
                      : "Already Booked"}
                  </span>

                  {/* ROOM NUMBER */}

                  {room.roomNumber && (
                    <span className="room-number">
                      Room {room.roomNumber}
                    </span>
                  )}

                </div>

                {/* ROOM CONTENT */}

                <div className="room-content">

                  <small className="room-category">
                    BREZORA STAY
                  </small>

                  <h2>
                    {roomName}
                  </h2>

                  <p className="room-description">
                    {roomDescription}
                  </p>

                  {/* FACILITIES */}

                  {facilities.length > 0 && (
                    <div className="room-facilities">
                      {facilities.map((facility, facilityIndex) => (
                        <span key={`${facility}-${facilityIndex}`}>
                          {facility}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* ROOM FOOTER */}

                  <div className="room-footer">

                    <div className="room-price">

                      <strong>
                        {room.price !== undefined &&
                        room.price !== null
                          ? `₹${room.price}`
                          : "Contact Us"}
                      </strong>

                      {room.price !== undefined &&
                        room.price !== null && (
                          <small>/ night</small>
                        )}

                    </div>

                    <button
                      type="button"
                      className="room-book-btn"
                      onClick={() => handleRoomSelect(room)}
                      disabled={!roomAvailable}
                    >
                      {roomAvailable
                        ? "View Details"
                        : "Unavailable"}

                      <span className="button-arrow">
                        →
                      </span>
                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>
      )}

    </section>
  );
}

export default Rooms;