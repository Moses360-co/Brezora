import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  getRooms,
  saveRooms,
} from "../services/roomService";

import "./AdminDashboard.scss";

function AdminDashboard() {
  const navigate = useNavigate();
  const successTimer = useRef(null);

  const [rooms, setRooms] = useState([]);
  const [priceDrafts, setPriceDrafts] = useState({});

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ========================================
  // LOAD ROOMS
  // ========================================

  useEffect(() => {
    loadRooms();

    return () => {
      window.clearTimeout(successTimer.current);
    };
  }, []);

  const loadRooms = () => {
    try {
      const storedRooms = getRooms();
      const roomList = Array.isArray(storedRooms)
        ? storedRooms
        : [];

      setRooms(roomList);

      const prices = {};

      roomList.forEach((room) => {
        prices[room.id] = String(room.price ?? "")
          .replace(/[₹,]/g, "")
          .replace(/\/\s*Day/i, "")
          .trim();
      });

      setPriceDrafts(prices);
    } catch (err) {
      console.error("Room loading failed:", err);
      setError("Unable to load rooms. Please refresh.");
    }
  };

  // ========================================
  // NOTIFICATIONS
  // ========================================

  const showSuccess = (message) => {
    setSuccess(message);
    setError("");

    window.clearTimeout(successTimer.current);

    successTimer.current = window.setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  const showError = (message) => {
    setError(message);
    setSuccess("");
  };

  // ========================================
  // SAVE UPDATED ROOMS
  // ========================================

  const updateRooms = (updatedRooms, message) => {
    try {
      saveRooms(updatedRooms);
      setRooms(updatedRooms);
      showSuccess(message);
    } catch (err) {
      console.error("Room update failed:", err);
      showError("Unable to save changes. Please try again.");
    }
  };

  // ========================================
  // ROOM PRICE
  // ========================================

  const handlePriceChange = (roomId, value) => {
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    setPriceDrafts((previous) => ({
      ...previous,
      [roomId]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSavePrice = (roomId) => {
    const priceValue = priceDrafts[roomId]?.trim();
    const numericPrice = Number(priceValue);

    if (
      !priceValue ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      showError("Please enter a valid room price.");
      return;
    }

    const formattedPrice =
      `₹${numericPrice.toLocaleString("en-IN")} / Day`;

    const updatedRooms = rooms.map((room) =>
      room.id === roomId
        ? { ...room, price: formattedPrice }
        : room
    );

    updateRooms(
      updatedRooms,
      "Room price updated successfully!"
    );
  };

  // ========================================
  // ROOM AVAILABILITY
  // ========================================

  const toggleAvailability = (roomId) => {
    const updatedRooms = rooms.map((room) =>
      room.id === roomId
        ? {
            ...room,
            available: !room.available,
          }
        : room
    );

    updateRooms(
      updatedRooms,
      "Room availability updated successfully!"
    );
  };

  // ========================================
  // LOGOUT
  // ========================================

  const logout = () => {
    localStorage.removeItem("brezora_admin");
    navigate("/admin", { replace: true });
  };

  // ========================================
  // ROOM STATISTICS
  // ========================================

  const availableRooms = rooms.filter(
    (room) => room.available === true
  ).length;

  const unavailableRooms = rooms.filter(
    (room) => room.available === false
  ).length;

  // ========================================
  // FORMAT PRICE
  // ========================================

  const formatPrice = (price) => {
    if (price === undefined || price === null || price === "") {
      return "Price not available";
    }

    return price;
  };

  // ========================================
  // DASHBOARD JSX
  // ========================================

  return (
    <main className="admin-dashboard">

      {/* HEADER */}

      <header className="admin-dashboard-header">
        <div className="admin-brand">
          <span className="admin-brand-label">
            BREZORA STAYS
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Manage your room prices and availability.
          </p>
        </div>

        <button
          type="button"
          className="admin-logout"
          onClick={logout}
        >
          <span>↪</span>
          Logout
        </button>
      </header>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}

      {success && (
        <div className="admin-success" role="status">
          {success}
        </div>
      )}

      {/* STATISTICS */}

      <section
        className="admin-statistics"
        aria-label="Room statistics"
      >
        <article className="admin-stat-card total">
          <div className="stat-icon">🏡</div>

          <div className="stat-details">
            <span>Total Rooms</span>
            <strong>{rooms.length}</strong>
          </div>
        </article>

        <article className="admin-stat-card available">
          <div className="stat-icon">✓</div>

          <div className="stat-details">
            <span>Available Rooms</span>
            <strong>{availableRooms}</strong>
          </div>
        </article>

        <article className="admin-stat-card unavailable">
          <div className="stat-icon">✕</div>

          <div className="stat-details">
            <span>Unavailable Rooms</span>
            <strong>{unavailableRooms}</strong>
          </div>
        </article>
      </section>

      {/* ROOM MANAGEMENT */}

      <section className="admin-room-section">

        <div className="admin-section-heading">
          <div>
            <span className="section-eyebrow">
              MANAGEMENT
            </span>

            <h2>Room Management</h2>

            <p>
              Update room prices and availability.
            </p>
          </div>

          <div className="room-count">
            {rooms.length} Rooms
          </div>
        </div>

        {/* ROOM LIST */}

        <div className="admin-room-list">

          {rooms.length === 0 ? (

            <div className="no-admin-rooms">
              <div className="empty-icon">🏡</div>

              <h3>No Rooms Found</h3>

              <p>
                No rooms are currently available to manage.
              </p>
            </div>

          ) : (

            rooms.map((room, index) => {
              const isAvailable = room.available === true;

              const roomLabel =
                room.roomNumber ?? room.id ?? index + 1;

              const roomName =
                room.title || room.name || "Room";

              return (
                <article
                  className={`admin-room-card ${
                    !isAvailable
                      ? "admin-room-unavailable"
                      : ""
                  }`}
                  key={room.id ?? index}
                  style={{
                    "--room-index": index,
                  }}
                >

                  {/* ROOM NUMBER */}

                  <div className="admin-room-number">
                    <span>ROOM</span>

                    <strong>{roomLabel}</strong>
                  </div>

                  {/* ROOM DETAILS */}

                  <div className="admin-room-info">
                    <h3>{roomName}</h3>

                    <p>{formatPrice(room.price)}</p>

                    {/* UPDATE PRICE */}

                    <div className="admin-price-action">

                      <label htmlFor={`room-price-${room.id}`}>
                        Update Room Price
                      </label>

                      <input
                        id={`room-price-${room.id}`}
                        type="number"
                        min="1"
                        step="1"
                        value={priceDrafts[room.id] ?? ""}
                        onChange={(event) =>
                          handlePriceChange(
                            room.id,
                            event.target.value
                          )
                        }
                        placeholder="Enter price"
                      />

                      <button
                        type="button"
                        className="save-price-button"
                        onClick={() =>
                          handleSavePrice(room.id)
                        }
                      >
                        Save Price
                      </button>

                    </div>
                  </div>

                  {/* AVAILABILITY */}

                  <div className="admin-room-action">

                    <span
                      className={`room-status ${
                        isAvailable
                          ? "available-status"
                          : "unavailable-status"
                      }`}
                    >
                      {isAvailable
                        ? "Available"
                        : "Unavailable"}
                    </span>

                    <button
                      type="button"
                      className={`availability-button ${
                        isAvailable
                          ? "disable"
                          : "enable"
                      }`}
                      onClick={() =>
                        toggleAvailability(room.id)
                      }
                      aria-pressed={!isAvailable}
                    >
                      {isAvailable
                        ? "Mark Unavailable"
                        : "Make Available"}
                    </button>

                  </div>

                </article>
              );
            })

          )}

        </div>
      </section>

      {/* FOOTER */}

      <footer className="admin-dashboard-footer">
        <span>BREZORA STAYS</span>

        <p>Room Management System</p>
      </footer>

    </main>
  );
}

export default AdminDashboard;