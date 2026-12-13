
import React, { useEffect, useState } from "react";
import { getAvailableRooms } from "../services/roomService";
import "./styles/Rooms.scss";

const Rooms = ({ onRoomSelect }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load available rooms
  const loadRooms = () => {
    try {
      const availableRooms = getAvailableRooms();
      setRooms(availableRooms);
    } catch (error) {
      console.error("Error loading rooms:", error);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();

    // Listen for room updates from Admin Dashboard
    const handleRoomsUpdate = () => {
      loadRooms();
    };

    window.addEventListener("roomsUpdated", handleRoomsUpdate);

    return () => {
      window.removeEventListener("roomsUpdated", handleRoomsUpdate);
    };
  }, []);

  // Handle room details navigation
  const handleViewDetails = (room) => {
    if (onRoomSelect) {
      onRoomSelect(room);
    }
  };

  // Format room price
  const formatPrice = (price) => {
    if (typeof price === "string" && price.includes("₹")) {
      return price;
    }

    const numericPrice = Number(
      String(price).replace(/[^\d.]/g, "")
    );

    return `₹${numericPrice.toLocaleString("en-IN")} / Day`;
  };

  // Loading state
  if (loading) {
    return (
      <section className="rooms-section">
        <div className="rooms-container">
          <p className="rooms-loading">Loading rooms...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="rooms-section" id="rooms">
      <div className="rooms-container">

        {/* Section Heading */}
        <div className="rooms-header">
          <span className="rooms-subtitle">DISCOVER YOUR STAY</span>

          <h2>
            Our <span>Rooms</span>
          </h2>

          <p>
            Experience comfort, relaxation, and memorable moments
            with our thoughtfully designed rooms.
          </p>
        </div>

        {/* Empty State */}
        {rooms.length === 0 ? (
          <div className="rooms-empty">
            <h3>No Rooms Available</h3>
            <p>
              Currently, there are no available rooms.
              Please check again later.
            </p>
          </div>
        ) : (
          <div className="rooms-grid">
            {rooms.map((room) => {
              const roomImage =
                room.image ||
                (room.gallery?.length > 0
                  ? room.gallery[0]
                  : "");

              return (
                <div className="room-card" key={room.id}>

                  {/* Room Image */}
                  <div className="room-image-wrapper">
                    {roomImage ? (
                      <img
                        src={roomImage}
                        alt={room.title || "Room"}
                        className="room-image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="room-image-placeholder">
                        Image Not Available
                      </div>
                    )}

                    <span className="room-availability">
                      Available
                    </span>
                  </div>

                  {/* Room Information */}
                  <div className="room-content">

                    <div className="room-heading">
                      <h3>{room.title || room.name}</h3>

                      {room.roomNumber && (
                        <span className="room-number">
                          Room {room.roomNumber}
                        </span>
                      )}
                    </div>

                    {room.type && (
                      <p className="room-type">{room.type}</p>
                    )}

                    <p className="room-description">
                      {room.desc ||
                        room.description ||
                        "Enjoy a comfortable and relaxing stay."}
                    </p>

                    {/* Facilities */}
                    {room.facilities?.length > 0 && (
                      <div className="room-facilities">
                        {room.facilities.map((facility, index) => (
                          <span
                            className="facility-item"
                            key={`${room.id}-facility-${index}`}
                          >
                            {facility}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Price and Button */}
                    <div className="room-footer">
                      <div className="room-price">
                        <span>Starting From</span>
                        <h4>{formatPrice(room.price)}</h4>
                      </div>

                      <button
                        type="button"
                        className="room-details-btn"
                        onClick={() => handleViewDetails(room)}
                      >
                        View Details
                        <span aria-hidden="true"> →</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Rooms;