import React from 'react'
import { FaSearch, FaHome, FaBuilding, FaHouseUser } from "react-icons/fa";
import HomeTwo from './HomeTwo';
import HeroThree from './HeroThree';
import HeroFour from './HeroFour';
import HowItWorksSection from './HowItWorksSection';

const Hero = () => {
    return (
        <div>
            <div
                className="
                relative h-[600px] flex items-center justify-center
                bg-cover bg-center
            "
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-black/30"></div>

                <div className="relative max-w-5xl mx-auto text-center">
                    <div className="flex flex-col items-center gap-5">

                        <button
                            className="
                            px-8 py-3 border border-blue-700 rounded-full 
                            text-blue-700 font-semibold
                            bg-white/80 backdrop-blur-md
                            hover:bg-blue-700 hover:text-white hover:shadow-xl 
                            transition-all duration-300
                        "
                        >
                            LET US GUIDE YOUR HOME
                        </button>

                        <h2 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
                            Believe in finding it
                        </h2>

                        <p className="text-lg md:text-xl text-white/90">
                            Search properties for sale and to rent in the UK
                        </p>

                        {/* Search Bar */}
                        <div
                            className="
                            w-[90%] md:w-[60%] flex items-center 
                            bg-white rounded-full shadow-xl px-4 py-2
                        "
                        >
                            <input
                                type="text"
                                placeholder="Enter Name, Keywords..."
                                className="flex-1 outline-none text-lg px-4"
                            />
                            <button
                                className="w-14 h-14 bg-yellow-400 rounded-full flex justify-center items-center shadow-lg hover:scale-105 transition"
                            >
                                <FaSearch className="text-black text-xl" />
                            </button>
                        </div>

                        {/* Title */}
                        <p className="text-white text-lg mt-6 font-medium tracking-wide">
                            What are you looking for?
                        </p>

                        {/* Category Buttons */}
                        <div className="flex gap-4 mt-4 flex-wrap justify-center">

                            <div className="flex items-center gap-3 
                                bg-white/70 backdrop-blur-md 
                                px-6 py-2 rounded-full shadow-lg hover:scale-105 transition">
                                <FaHome className="text-black text-xl" />
                                <span className="text-black font-medium">Modern Villa</span>
                            </div>

                            <div className="flex items-center gap-3 
                                bg-white/70 backdrop-blur-md 
                                px-6 py-2 rounded-full shadow-lg hover:scale-105 transition">
                                <FaBuilding className="text-black text-xl" />
                                <span className="text-black font-medium">Apartment</span>
                            </div>

                            <div className="flex items-center gap-3 
                                bg-white/70 backdrop-blur-md 
                                px-6 py-2 rounded-full shadow-lg hover:scale-105 transition">
                                <FaHouseUser className="text-black text-xl" />
                                <span className="text-black font-medium">Town House</span>
                            </div>

                        </div>

                    </div>
                </div>

            </div>


            <HomeTwo />
            <HeroThree />
            <HeroFour />
            <HowItWorksSection />
        </div>
    );
};

export default Hero;
