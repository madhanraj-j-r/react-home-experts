import React from "react";
import Carousel from "../Carousel/Carousel";

const ProductCard = ({ products }) => {
    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-2xl font-bold mb-4">Most Booked Service</h2>
                <p className="text-[#125093]">See all</p>
            </div>
            <Carousel products={products} />
        </div>
    );
};

export default ProductCard;
