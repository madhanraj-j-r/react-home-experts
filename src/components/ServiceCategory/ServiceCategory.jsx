import React from "react";
import { images } from "../../assets/slider/images";
import Star1 from "../../assets/Star 1.png";

export default function ServiceCategory() {
  return (
    <>
      <div className="px-4 md:px-8">
        {/* Header Section */}
        <div className="flex items-center gap-2 mt-6 mb-2">
          <img src={Star1} alt="" className="w-6 h-6 md:w-8 md:h-8" />
          <p className="border rounded-full font-inter px-3 p-2 text-sm md:text-base">
            Our Services
          </p>
        </div>

        {/* Title & Description */}
        <div className="flex flex-col md:flex-row justify-between mt-3 items-start md:items-center gap-4">
          <div className="text-3xl md:text-5xl lg:text-[68px] font-bold font-inter text-left leading-tight">
            <p>Home care</p>
            <p>essentials</p>
          </div>
          <div className="text-base md:text-lg lg:text-[22px] font-inter text-left md:w-1/2 w-full">
            <p>
              Explore Space home care essentials – expert cleaning, plumbing, AC
              maintenance, painting, and more. Fast, reliable doorstep service.
            </p>
          </div>
        </div>
      </div>

      {/* Auto Slider */}
      <div className="overflow-hidden py-6">
        <div
          className="flex gap-4"
          style={{
            width: "max-content",
            animation: "scroll 20s linear infinite",
          }}
        >
          {[...images, ...images].map((service, i) => (
            <div
              key={i}
              className={`min-w-[160px] sm:min-w-[180px] md:min-w-[200px] rounded-xl ${service.color} text-white p-2 shadow-lg`}
            >
              <h3 className="text-center font-semibold mb-2 text-sm md:text-base">
                {service.title}
              </h3>
              <img
                src={service.image}
                alt={service.title}
                className="rounded-lg w-full h-32 sm:h-36 md:h-40 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Inline keyframes (no tailwind config) */}
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}
        </style>
      </div>
    </>
  );
}
