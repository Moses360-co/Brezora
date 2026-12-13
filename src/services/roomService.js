// ========================================
// ROOM IMAGE IMPORTS
// ========================================

import Image1 from "../assets/vemal1.jpeg";
import Image2 from "../assets/vemal2.jpeg";
import Image3 from "../assets/vemal3.jpeg";
import Image4 from "../assets/vemal4.jpeg";
import Image5 from "../assets/vemal5.jpeg";
import Image6 from "../assets/vemal6.jpeg";
import Image7 from "../assets/vemal7.jpeg";
import Image8 from "../assets/vemal8.jpeg";
import Image9 from "../assets/vemal9.jpeg";
import Image10 from "../assets/vemal10.jpeg";

import Image11 from "../assets/vemal11.jpeg";
import Image12 from "../assets/vemal12.jpeg";
import Image13 from "../assets/vemal13.jpeg";
import Image14 from "../assets/vemal14.jpeg";
import Image15 from "../assets/vemal15.jpeg";
import Image16 from "../assets/vemal16.jpeg";
import Image17 from "../assets/vemal17.jpeg";
import Image18 from "../assets/vemal18.jpeg";
import Image19 from "../assets/vemal19.jpeg";
import Image20 from "../assets/vemal20.jpeg";

import Image21 from "../assets/justin1.jpeg";
import Image22 from "../assets/justin2.jpeg";
import Image23 from "../assets/justin3.jpeg";
import Image24 from "../assets/justin4.jpeg";
import Image25 from "../assets/justin5.jpeg";
import Image26 from "../assets/justin6.jpeg";
import Image27 from "../assets/justin7.jpeg";
import Image28 from "../assets/justin8.jpeg";
import Image29 from "../assets/justin9.jpeg";

import Image30 from "../assets/nanam2.jpeg";
import Image31 from "../assets/nanam3.jpeg";
import Image32 from "../assets/nanam4.jpeg";
import Image33 from "../assets/nanam5.jpeg";
import Image34 from "../assets/nanam6.jpeg";
import Image35 from "../assets/nanam7.jpeg";

import Image36 from "../assets/Aaron1.jpeg";
import Image37 from "../assets/Aaron2.jpeg";
import Image38 from "../assets/Aaron3.jpeg";
import Image39 from "../assets/Aaron4.jpeg";
import Image40 from "../assets/Aaron5.jpeg";
import Image41 from "../assets/Aaron6.jpeg";
import Image42 from "../assets/Aaron7.jpeg";
import Image43 from "../assets/Aaron8.jpeg";

// ========================================
// STORAGE KEY
// ========================================

const STORAGE_KEY = "brezora_rooms";

// ========================================
// DEFAULT ROOMS
// ========================================

const defaultRooms = [

  {
    id: 1,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: null,

    gallery: [
      Image36,
      Image37,
      Image38,
      Image39,
      Image40,
      Image41,
      Image42,
      Image43,
    ],

    desc: "Experience luxury and comfort in beautifully designed rooms. Enjoy premium amenities, peaceful surroundings, and a relaxing atmosphere for an unforgettable stay.",

    available: true,
  },

  {
    id: 2,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: Image10,

    gallery: [
      Image1,
      Image2,
      Image3,
      Image4,
      Image5,
      Image6,
      Image7,
      Image8,
      Image9,
    ],

    desc: "Feel at home with our cozy and well-maintained rooms. Every space is thoughtfully designed to provide comfort, convenience, and relaxation.",

    available: true,
  },

  {
    id: 3,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: null,

    gallery: [
      Image12,
      Image11,
      Image13,
      Image14,
      Image15,
      Image16,
      Image17,
      Image18,
      Image19,
      Image20,
    ],

    desc: "Escape from your busy routine and enjoy a refreshing stay surrounded by nature. Discover peaceful mornings, fresh air, and beautiful surroundings.",

    available: true,
  },

  {
    id: 4,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: Image21,

    gallery: [
      Image21,
      Image22,
      Image23,
      Image24,
      Image25,
      Image26,
      Image27,
      Image28,
      Image29,
    ],

    desc: "Create wonderful memories with your loved ones. Our spacious rooms offer a comfortable and welcoming environment for families and groups.",

    available: true,
  },

  {
    id: 5,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 8000,
    image: null,

    gallery: [],

    desc: "Enjoy a hassle-free stay with modern facilities, clean interiors, comfortable bedding, Wi-Fi, and all the essential amenities you need.",

    available: true,
  },

  {
    id: 6,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 8000,
    image: null,

    gallery: [
      Image30,
      Image31,
      Image32,
      Image33,
      Image34,
      Image35,
    ],

    desc: "Make every trip special with a perfect place to stay. Whether it's a weekend getaway, family vacation, or romantic escape, enjoy a memorable experience with us.",

    available: true,
  },

];

// ========================================
// NORMALIZE PRICE
// ========================================

const normalizePrice = (price, fallback = 0) => {

  if (
    typeof price === "number" &&
    Number.isFinite(price)
  ) {
    return price;
  }

  const parsedPrice = Number(
    String(price ?? "").replace(/[^\d.]/g, "")
  );

  return Number.isFinite(parsedPrice)
    ? parsedPrice
    : fallback;

};

// ========================================
// GET ALL ROOMS
// ========================================

export const getRooms = () => {

  try {

    const savedRooms = localStorage.getItem(STORAGE_KEY);

    // First-time website visit
    if (!savedRooms) {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultRooms)
      );

      return defaultRooms;
    }

    const parsedRooms = JSON.parse(savedRooms);

    if (!Array.isArray(parsedRooms)) {
      throw new Error("Invalid room data");
    }

    // Merge saved admin information with default rooms
    const updatedRooms = defaultRooms.map((defaultRoom) => {

      const savedRoom = parsedRooms.find(
        (room) => room.id === defaultRoom.id
      );

      // New room not previously saved
      if (!savedRoom) {
        return defaultRoom;
      }

      return {

        ...defaultRoom,

        // Preserve admin room title
        title:
          savedRoom.title || defaultRoom.title,

        // Preserve checkout time
        time:
          savedRoom.time || defaultRoom.time,

        // Preserve admin price
        price: normalizePrice(
          savedRoom.price,
          defaultRoom.price
        ),

        // ALWAYS USE LATEST DESCRIPTION
        desc: defaultRoom.desc,

        // Preserve admin availability
        available:
          typeof savedRoom.available === "boolean"
            ? savedRoom.available
            : defaultRoom.available,

        // Always use original imported images
        image: defaultRoom.image,

        gallery: defaultRoom.gallery,

      };

    });

    // Save updated room data
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRooms)
    );

    return updatedRooms;

  } catch (error) {

    console.error(
      "Error loading rooms:",
      error
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultRooms)
    );

    return defaultRooms;

  }

};

// ========================================
// GET AVAILABLE ROOMS
// ========================================

export const getAvailableRooms = () => {

  const rooms = getRooms();

  return rooms.filter(
    (room) => room.available === true
  );

};

// ========================================
// SAVE ROOMS
// ========================================

export const saveRooms = (rooms) => {

  if (!Array.isArray(rooms)) {
    throw new Error("Invalid rooms data");
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(rooms)
  );

  // Notify frontend components
  window.dispatchEvent(
    new Event("roomsUpdated")
  );

};

// ========================================
// RESET ROOMS
// ========================================

export const resetRooms = () => {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(defaultRooms)
  );

  window.dispatchEvent(
    new Event("roomsUpdated")
  );

  return defaultRooms;

};

// ========================================
// EXPORT DEFAULT ROOMS
// ========================================

export { defaultRooms };