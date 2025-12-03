import React from 'react';
// Waxaan u isticmaalay FaIcons si ay u noqdaan kuwa ugu habboon React Icons
import { FaMapMarkerAlt, FaUserTie, FaKey } from 'react-icons/fa';
import { IoHome } from 'react-icons/io5';

const HowItWorksSection = () => {
    // Xogta Marxaladaha Shaqada
    const steps = [
        {
            icon: FaMapMarkerAlt, // Icon-ka la midka ah 'Goobta' ama 'Raadinta'
            title: 'Find Real Estate',
            description: 'Samo pellentesque egetas elementum egetas faucibus sem. Vet nunc egestas ut morbi.',
        },
        {
            icon: FaUserTie, // Icon-ka wakiilka (Realtor)
            title: 'Meet Realtor',
            description: 'Samo pellentesque egetas elementum egetas faucibus sem. Vet nunc egestas ut morbi.',
        },
        {
            icon: FaKey, // Icon-ka furaha
            title: 'Take The Keys',
            description: 'Samo pellentesque egetas elementas egetas faucibus sem. Vet nunc egestas ut morbi.',
        },
    ];

    // URL-yada Sawirada Tusaalaha ah (Placeholder URLs)
    const imageURLs = {
        topFamily: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFtaWx5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D",
        bottomFamily: "https://plus.unsplash.com/premium_photo-1681910376701-4f699075b8b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGZhbWlseSUyMGhvdXNlfGVufDB8fDB8fHww",
        modernHouse: "https://images.unsplash.com/photo-1560170412-0f7df0eb0fb1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGZhbWlseSUyMGhvdXNlfGVufDB8fDB8fHww",
    };

    return (
        <div className="py-20 bg-white">
            <div className="container max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-start justify-between">

                {/* === Qaybta Bidix (Sawirrada) === */}
                <div className="relative w-full lg:w-1/2 h-[500px] mb-12 lg:mb-0">

                    {/* Sawirka Sare (Lammaanaha) */}
                    <div className="absolute top-0 left-0">
                        <img
                            className="w-[350px] h-auto rounded-xl shadow-xl object-cover"
                            src={imageURLs.topFamily}
                            alt="Family couple looking at a house"
                        />
                    </div>

                    {/* Sawirka Hoose (Qoyska) */}
                    <div className="absolute top-40 mt-20 left-0">
                        <img
                            className="w-[200px] h-auto rounded-xl shadow-xl object-cover"
                            src={imageURLs.bottomFamily}
                            alt="Family sitting together"
                        />
                    </div>

                    {/* Sawirka Guriga Casriga ah (Modern House) */}
                    <div className="absolute bottom-0 right-0">
                        <img
                            className="w-[300px] h-[350px] rounded-xl shadow-2xl object-cover"
                            src={imageURLs.modernHouse}
                            alt="Modern architectural house"
                        />
                    </div>

                    {/* Bubble-ka Tirada Guryaha (Properties For Sell) */}
                    <div className="absolute top-64 left-44 z-10 bg-white p-2 rounded-xl shadow-lg flex items-center transform -translate-y-1/2">
                        <div className="bg-green-700 p-2 rounded-full mr-2">
                            <IoHome className="text-white text-lg" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">Properties For Sell</p>
                            <p className="text-lg font-bold text-gray-900">14K</p>
                        </div>
                    </div>
                </div>

                {/* === Qaybta Midig (Sharaxaadda - How It Works) === */}
                <div className="w-full lg:w-1/2 lg:pl-16">
                    <h3 className="text-lg font-semibold text-gray-500 mb-2">How It works?</h3>
                    <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                        Find a perfect home
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-lg">
                        Pellentesque egestas elementum egetas faucibus sem. Velit nunc egestas ut morbi. Leo diam diam.
                    </p>

                    {/* Marxaladaha Shaqada */}
                    <div className="space-y-6">
                        {steps.map((step, index) => (
                            <div key={index} className="flex items-start">
                                {/* Icon-ka Hore */}
                                <div className="flex-shrink-0 mr-4 mt-1">
                                    <step.icon className="w-6 h-6 text-yellow-600 bg-yellow-100 p-1.5 rounded-full" />
                                </div>

                                {/* Qoraalka */}
                                <div>
                                    <h4 className="text-base font-bold text-gray-900">{step.title}</h4>
                                    <p className="text-sm text-gray-600 max-w-md">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorksSection;