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

  const [titleDrafts, setTitleDrafts] = useState({});
  const [priceDrafts, setPriceDrafts] = useState({});

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ========================================
  // LOAD ROOMS
  // ========================================

  useEffect(() => {
    try {
      const storedRooms = getRooms();

      const roomList = Array.isArray(storedRooms)
        ? storedRooms
        : [];

      setRooms(roomList);

      const initialTitles = {};
      const initialPrices = {};

      roomList.forEach((room) => {
        initialTitles[room.id] = room.title || "";

        initialPrices[room.id] = String(
          room.price || ""
        )
          .replace(/[₹,]/g, "")
          .replace(/\/\s*Day/i, "")
          .trim();
      });

      setTitleDrafts(initialTitles);
      setPriceDrafts(initialPrices);
    } catch (err) {
      console.error("Failed to load rooms:", err);

      setError(
        "Unable to load rooms. Please refresh the page."
      );
    }
  }, []);

  // ========================================
  // SHOW SUCCESS MESSAGE
  // ========================================

  const showSuccess = (message) => {
    setSuccess(message);
    setError("");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  // ========================================
  // UPDATE ROOM TITLE INPUT
  // ========================================

  const handleTitleChange = (roomId, value) => {
    setTitleDrafts((previous) => ({
      ...previous,
      [roomId]: value,
    }));

    setError("");
    setSuccess("");
  };

  // ========================================
  // SAVE ROOM TITLE
  // ========================================

  const handleSaveTitle = (roomId) => {
    const newTitle = titleDrafts[roomId]?.trim();

    if (!newTitle) {
      setError("Please enter a room title.");
      setSuccess("");
      return;
    }

    try {
      const updatedRooms = rooms.map((room) =>
        room.id === roomId
          ? {
              ...room,
              title: newTitle,
            }
          : room
      );

      saveRooms(updatedRooms);

      setRooms(updatedRooms);

      showSuccess(
        "Room title updated successfully!"
      );
    } catch (err) {
      console.error("Title update failed:", err);

      setError("Unable to update room title.");
      setSuccess("");
    }
  };

  // ========================================
  // UPDATE ROOM PRICE INPUT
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

  // ========================================
  // SAVE ROOM PRICE
  // ========================================

  const handleSavePrice = (roomId) => {
    const priceValue = priceDrafts[roomId]?.trim();

    const numericPrice = Number(priceValue);

    if (
      !priceValue ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      setError("Please enter a valid room price.");
      setSuccess("");
      return;
    }

    try {
      const formattedPrice =
        `₹${numericPrice.toLocaleString("en-IN")} / Day`;

      const updatedRooms = rooms.map((room) =>
        room.id === roomId
          ? {
              ...room,
              price: formattedPrice,
            }
          : room
      );

      saveRooms(updatedRooms);

      setRooms(updatedRooms);

      showSuccess(
        "Room price updated successfully!"
      );
    } catch (err) {
      console.error("Price update failed:", err);

      setError("Unable to update room price.");
      setSuccess("");
    }
  };

  // ========================================
  // TOGGLE ROOM AVAILABILITY
  // ========================================

  const toggleAvailability = (roomId) => {
    try {
      const updatedRooms = rooms.map((room) =>
        room.id === roomId
          ? {
              ...room,
              available: !room.available,
            }
          : room
      );

      saveRooms(updatedRooms);

      setRooms(updatedRooms);

      showSuccess(
        "Room availability updated successfully!"
      );
    } catch (err) {
      console.error(
        "Failed to update room availability:",
        err
      );

      setError(
        "Unable to update room availability. Please try again."
      );

      setSuccess("");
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
  // FORMAT PRICE
  // ========================================

  const formatPrice = (price) => {
    if (price === undefined || price === null || price === "") {
      return "Price not available";
    }

    return price;
  };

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
        <div
          className="admin-error"
          role="alert"
        >
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}

      {success && (
        <div
          className="admin-success"
          role="status"
        >
          {success}
        </div>
      )}

      {/* STATISTICS */}

      <section
        className="admin-statistics"
        aria-label="Room statistics"
      >

        <article className="admin-stat-card total">

          <div className="stat-icon">
            🏡
          </div>

          <div className="stat-details">

            <span>
              Total Rooms
            </span>

            <strong>
              {rooms.length}
            </strong>

          </div>

        </article>

        <article className="admin-stat-card available">

          <div className="stat-icon">
            ✓
          </div>

          <div className="stat-details">

            <span>
              Available Rooms
            </span>

            <strong>
              {availableRooms}
            </strong>

          </div>

        </article>

        <article className="admin-stat-card unavailable">

          <div className="stat-icon">
            ✕
          </div>

          <div className="stat-details">

            <span>
              Unavailable Rooms
            </span>

            <strong>
              {unavailableRooms}
            </strong>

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

            <h2>
              Room Management
            </h2>

            <p>
              Manage room titles, prices, and availability.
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

              <div className="empty-icon">
                🏡
              </div>

              <h3>
                No Rooms Found
              </h3>

              <p>
                No rooms are currently available to manage.
              </p>

            </div>

          ) : (

            rooms.map((room, index) => {

              const isAvailable =
                room.available === true;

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

                    <span>
                      ROOM
                    </span>

                    <strong>
                      {roomLabel}
                    </strong>

                  </div>

                  {/* ROOM INFORMATION */}

                  <div className="admin-room-info">

                    <h3>
                      {roomName}
                    </h3>

                    <p>
                      {formatPrice(room.price)}
                    </p>

                    {/* UPDATE ROOM TITLE */}

                    <div className="admin-price-action">

                      <label
                        htmlFor={`room-title-${room.id}`}
                      >
                        Update Room Title
                      </label>

                      <input
                        id={`room-title-${room.id}`}
                        type="text"
                        value={
                          titleDrafts[room.id] ?? ""
                        }
                        onChange={(event) =>
                          handleTitleChange(
                            room.id,
                            event.target.value
                          )
                        }
                        placeholder="Enter room title"
                      />

                      <button
                        type="button"
                        className="save-price-button"
                        onClick={() =>
                          handleSaveTitle(room.id)
                        }
                      >
                        Save Title
                      </button>

                    </div>

                    {/* UPDATE ROOM PRICE */}

                    <div className="admin-price-action">

                      <label
                        htmlFor={`room-price-${room.id}`}
                      >
                        Update Room Price
                      </label>

                      <input
                        id={`room-price-${room.id}`}
                        type="number"
                        min="1"
                        step="1"
                        value={
                          priceDrafts[room.id] ?? ""
                        }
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

        <span>
          BREZORA STAYS
        </span>

        <p>
          Room Management System
        </p>

      </footer>

    </main>
  );
}

export default AdminDashboard;