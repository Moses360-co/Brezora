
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
    gallery: [],
    desc: "Perfect for solo travelers.",
    available: true,
  },
  {
    id: 2,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: Image10,
    gallery: [
      Image1, Image2, Image3, Image4, Image5,
      Image6, Image7, Image8, Image9,
    ],
    desc: "Premium interiors with view.",
    available: true,
  },
  {
    id: 3,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: null,
    gallery: [
      Image12, Image11, Image13, Image14, Image15,
      Image16, Image17, Image18, Image19, Image20,
    ],
    desc: "Perfect for families.",
    available: true,
  },
  {
    id: 4,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 6000,
    image: Image21,
    gallery: [
      Image21, Image22, Image23, Image24, Image25,
      Image26, Image27, Image28, Image29,
    ],
    desc: "Luxury stay with scenic view.",
    available: true,
  },
  {
    id: 5,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 8000,
    image: null,
    gallery: [],
    desc: "Best for large groups.",
    available: true,
  },
  {
    id: 6,
    title: "Breezora Stay",
    time: "Check-out 10:00 AM",
    price: 8000,
    image: null,
    gallery: [
      Image30, Image31, Image32,
      Image33, Image34, Image35,
    ],
    desc: "Best for large groups.",
    available: true,
  },
];

// ========================================
// NORMALIZE PRICE
// ========================================

const normalizePrice = (price, fallback = 0) => {
  if (typeof price === "number" && Number.isFinite(price)) {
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
// GET ROOMS
// ========================================

export const getRooms = () => {
  const savedRooms = localStorage.getItem(STORAGE_KEY);

  if (!savedRooms) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultRooms)
    );

    return defaultRooms;
  }

  try {
    const parsedRooms = JSON.parse(savedRooms);

    if (!Array.isArray(parsedRooms)) {
      throw new Error("Invalid room data");
    }

    const updatedRooms = defaultRooms.map((defaultRoom) => {
      const savedRoom = parsedRooms.find(
        (room) => room.id === defaultRoom.id
      );

      if (!savedRoom) {
        return defaultRoom;
      }

      return {
        ...defaultRoom,

        title: savedRoom.title || defaultRoom.title,

        time: savedRoom.time || defaultRoom.time,

        price: normalizePrice(
          savedRoom.price,
          defaultRoom.price
        ),

        desc: savedRoom.desc || defaultRoom.desc,

        available:
          typeof savedRoom.available === "boolean"
            ? savedRoom.available
            : defaultRoom.available,

        // Always retain the original imported images.
        image: defaultRoom.image,

        gallery: defaultRoom.gallery,
      };
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRooms)
    );

    return updatedRooms;

  } catch (error) {
    console.error("Error loading rooms:", error);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultRooms)
    );

    return defaultRooms;
  }
};

// ========================================
// SAVE ROOMS
// ========================================

export const saveRooms = (rooms) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(rooms)
  );

  window.dispatchEvent(new Event("roomsUpdated"));
};

// ========================================
// RESET ROOMS
// ========================================

export const resetRooms = () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(defaultRooms)
  );

  window.dispatchEvent(new Event("roomsUpdated"));

  return defaultRooms;
};

// ========================================
// EXPORT DEFAULT ROOMS
// ========================================

export { defaultRooms };