import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getRooms,
  saveRooms,
} from "../services/roomService";

import "./AdminDashboard.scss";

function AdminDashboard() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState("");

  // ========================================
  // LOAD ROOMS
  // ========================================

  useEffect(() => {
    try {
      const storedRooms = getRooms();

      setRooms(
        Array.isArray(storedRooms)
          ? storedRooms
          : []
      );
    } catch (err) {
      console.error("Failed to load rooms:", err);
      setError("Unable to load rooms. Please refresh the page.");
    }
  }, []);

  // ========================================
  // TOGGLE ROOM AVAILABILITY
  // ========================================

  const toggleAvailability = (roomId) => {
    try {
      const updatedRooms = rooms.map((room) => {
        if (room.id === roomId) {
          return {
            ...room,
            available: !room.available,
          };
        }

        return room;
      });

      saveRooms(updatedRooms);
      setRooms(updatedRooms);
      setError("");
    } catch (err) {
      console.error("Failed to update room:", err);
      setError("Unable to update room availability. Please try again.");
    }
  };

  // ========================================
  // LOGOUT
  // ========================================

  const logout = () => {
    localStorage.removeItem("brezora_admin");
    navigate("/admin");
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
  // JSX
  // ========================================

  return (
    <main className="admin-dashboard">

      {/* HEADER */}

      <header className="admin-dashboard-header">

        <div className="admin-brand">
          <span className="admin-brand-label">
            BREZORA STAYS
          </span>

          <h1>
            Admin Dashboard
          </h1>

          <p>
            Manage your rooms and availability.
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
              Control room availability for your website.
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

              const roomPrice =
                room.price != null
                  ? `₹${Number(room.price).toLocaleString("en-IN")}`
                  : "Price not available";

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

                  {/* ROOM INFORMATION */}

                  <div className="admin-room-info">

                    <h3>{roomName}</h3>

                    <p>{roomPrice} <span>/ night</span></p>

                  </div>

                  {/* ROOM ACTION */}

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
                      aria-label={`${
                        isAvailable
                          ? "Mark"
                          : "Make"
                      } ${roomName} ${
                        isAvailable
                          ? "unavailable"
                          : "available"
                      }`}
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