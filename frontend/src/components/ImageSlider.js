//

import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function ImageSlider() {
  const images = [
    require("../assets/makeUp.avif"),
    require("../assets/perfum.jpg"),
    require("../assets/perfum2.jpg"),
    require("../assets/photo-1594035910387-fea47794261f.avif"),
    require("../assets/photo-1619607146034-5a05296c8f9a.avif"),
  ];

  const [index, setIndex] = useState(0);

  // AUTO SLIDE EVERY 3 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const prevSlide = () => setIndex((index - 1 + images.length) % images.length);

  const nextSlide = () => setIndex((index + 1) % images.length);

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {/* SLIDER IMAGE */}
      <img
        src={images[index]?.default || images[index]}
        alt="slide"
        className="absolute w-full h-full object-cover transition-all duration-700"
      />
      <img
        src={images[index].default || images[index]}
        alt="slide"
        className="absolute w-full h-full object-cover"
      />

      {/*  TEXT ON TOP OF IMAGE */}

      <div className="absolute left-14 top-1/3 transform -translate-y-1/2  font-sans text-gray-100">
        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg ">
          Welcome to Alluring Auras
        </h1>
        <p className="text-xl md:text-2xl mt-3 drop-shadow-lg">
          Beauty • Wellness • Elegance
        </p>
        <button className="mt-4 px-3 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-base hover:orange-500 shadow-lg border border-orange-200">
          Discover Services
        </button>
      </div>

      {/* LEFT BUTTON */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-10"
      >
        <FaChevronLeft size={28} />
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-10"
      >
        <FaChevronRight size={28} />
      </button>

      {/* DARK OVERLAY */}
      <div className="absolute w-full h-full bg-black/20"></div>
    </div>
  );
}

export default ImageSlider;
