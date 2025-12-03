import React from 'react'
import { FaRegFileAlt, FaHome, FaShieldAlt } from "react-icons/fa";

const HomeTwo = () => {
    return (
        <div className="w-full py-20 bg-white">
            {/* Title Section */}
            <div className="text-center mb-14">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Why You Should Work With Us
                </h2>
                <p className="text-gray-500 mt-3">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
            </div>

            {/* Icons Section */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center px-6">

                {/* Box 1 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                        <FaRegFileAlt className="text-3xl text-gray-700" />
                    </div>
                    <h3 className="font-semibold text-xl text-gray-800">Wide Range of Properties</h3>
                    <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                        We offer expert legal help for all related property items in Dubai.
                    </p>
                </div>

                {/* Box 2 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                        <FaHome className="text-3xl text-gray-700" />
                    </div>
                    <h3 className="font-semibold text-xl text-gray-800">Buy or Rent Homes</h3>
                    <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                        We sell your home at the best market price and very quickly as well.
                    </p>
                </div>

                {/* Box 3 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                        <FaShieldAlt className="text-3xl text-gray-700" />
                    </div>
                    <h3 className="font-semibold text-xl text-gray-800">Trusted by Thousands</h3>
                    <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                        We offer you free consultancy to get a loan for your new home.
                    </p>
                </div>

            </div>
        </div>
    )
}

export default HomeTwo;
