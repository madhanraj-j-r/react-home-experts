import React from 'react';
import gallery1 from '../../assets/images/gallery1.png';
import gallery2 from '../../assets/images/gallery2.png';
import gallery3 from '../../assets/images/gallery3.png';
import avatar1 from '../../assets/avatar/avatar1.png';
import avatar2 from '../../assets/avatar/avatar2.png';
import avatar3 from '../../assets/avatar/avatar3.png';

const HeroSection = () => {
    return (
        <main className="px-4 sm:px-6 md:px-10 lg:px-16 py-6">
            {/* Hero Section */}
            <section className="text-center mt-6 md:mt-10">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
                    Home Experts at Your 🏠 Door
                </h1>
                <p className="text-gray-600 mt-3 text-sm sm:text-base max-w-xl mx-auto px-2">
                    Expert home services, delivered to your doorstep – get reliable
                    handyman solutions with ease. Fast, professional, and tailored to
                    your needs.
                </p>
            </section>

            {/* Gallery Grid Section */}
            <div
                className="grid grid-flow-col grid-rows-3 gap-4 p-4 mt-10
                           max-md:grid-flow-row max-md:grid-cols-2 max-sm:grid-cols-1"
            >
                {/* Left Large Image */}
                <div className="row-span-3 relative max-md:row-span-1 max-md:col-span-2">
                    <img
                        src={gallery1}
                        alt="Gallery 1"
                        className="h-full w-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-4 left-4 text-white">
                        <p className="font-semibold">Skilled Experts,</p>
                        <p>Reliable Service</p>
                    </div>
                </div>

                {/* Top Middle Image */}
                <div className="col-span-2 row-span-2 flex justify-center items-center relative max-md:col-span-2 max-md:row-span-1">
                    <img
                        src={gallery2}
                        alt="Gallery 2"
                        className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-4 left-4 text-white">
                        <p className="font-semibold">Fast Booking</p>
                        <p>Instant Help</p>
                    </div>
                </div>

                {/* Center Box */}
                <div
                    className="col-span-2 bg-[#587CFF] text-white flex justify-evenly items-center rounded-xl text-2xl font-semibold 
                               max-md:col-span-2 max-sm:flex-col max-sm:py-6"
                >
                    <div className="flex -space-x-4">
                        <img
                            src={avatar1}
                            className="border-2 border-white rounded-full w-10 h-10"
                            alt="Avatar 1"
                        />
                        <img
                            src={avatar2}
                            className="border-2 border-white rounded-full w-10 h-10"
                            alt="Avatar 2"
                        />
                        <img
                            src={avatar3}
                            className="border-2 border-white rounded-full w-10 h-10"
                            alt="Avatar 3"
                        />
                    </div>
                    <div className="text-left">
                        <p className="text-lg font-bold">98%</p>
                        <p className="text-sm">Customer Satisfaction</p>
                    </div>
                </div>

                {/* Right Large Image */}
                <div className="row-span-3 relative max-md:row-span-1 max-md:col-span-2">
                    <img
                        src={gallery3}
                        alt="Gallery 3"
                        className="h-full w-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-4 left-4 text-white">
                        <p className="font-semibold">Safe, Easy,</p>
                        <p>On-Demand</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default HeroSection;
