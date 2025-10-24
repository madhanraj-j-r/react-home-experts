import React, { useRef } from "react";
import { FaArrowRight, FaStar } from "react-icons/fa";

const Carousel = ({ products }) => {
  const carouselRef = useRef(null);

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: 300, // adjust based on card width
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full relative">
      {/* Carousel container */}
      <div
        ref={carouselRef}
        className="flex overflow-x-auto gap-5 no-scrollbar pb-4 scroll-smooth"
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="min-w-[200px] border rounded-xl p-3 shadow hover:shadow-lg transition flex-shrink-0"
          >
            <img
              src={product?.thumbnailUrl}
              alt={product?.title}
              className="w-full rounded-lg"
            />
            <h3 className="text-lg font-semibold mt-2">{product?.title}</h3>

            <p className="bg-[#F3F3F3] w-[30px] rounded-full px text-[8px] my-1">
              <FaStar className="inline text-yellow-400 mr-1" />
              4.8
            </p>

            <p className="text-gray-500 mt-1 text-left">
              Starts at
              <div className="flex gap-2 items-end">
                <strike className="text-black text-sm">₹650</strike>
                <span className="text-[#125093] font-semibold text-lg">₹550</span>
              </div>
            </p>
          </div>
        ))}
      </div>

      {/* Right arrow button */}
      <button
        onClick={scrollNext}
        className="absolute top-1/2 right-0 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
      >
        <FaArrowRight />
      </button>
    </div>
  );
};

export default Carousel;
