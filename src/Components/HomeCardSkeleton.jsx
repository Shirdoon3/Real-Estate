// HomeCardSkeleton.jsx
import React from "react";

const HomeCardSkeleton = () => {
    return (
        <div className='rounded-xl overflow-hidden shadow bg-white transition duration-500'>
            <div role="status" className="animate-pulse">

                {/* Qaybta Sare: Sawirka Placeholder */}
                <div className="relative h-64 bg-gray-200 dark:bg-gray-700 w-full">
                    {/* Icon-ka Sawirka ah */}
                    <svg
                        className="w-11 h-11 text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24">
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
                        />
                    </svg>
                    {/* Placeholders Badhamada */}
                    <div className="absolute top-4 left-4 flex space-x-2">
                        <span className="bg-gray-300 h-6 w-16 rounded-full dark:bg-gray-600"></span>
                        <span className="bg-gray-300 h-6 w-20 rounded-full dark:bg-gray-600"></span>
                    </div>
                </div>

                {/* Qaybta Hoose: Macluumaadka Qoraalka Placeholder */}
                <div className="p-4 space-y-3">
                    {/* Cinwaanka */}
                    <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-600 w-3/4"></div>
                    {/* Goobta */}
                    <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[50%]"></div>
                    {/* Qiimaha iyo Details-ka */}
                    <div className="flex justify-between items-center pt-2">
                        {/* Qiimaha */}
                        <div className="h-5 bg-gray-400 rounded-full dark:bg-gray-500 w-1/4"></div>
                        {/* Beds/Baths/Area Icons (Placeholders) */}
                        <div className="flex items-center space-x-3">
                            <div className="h-4 w-4 bg-gray-300 rounded-full dark:bg-gray-600"></div>
                            <div className="h-4 w-4 bg-gray-300 rounded-full dark:bg-gray-600"></div>
                            <div className="h-4 w-4 bg-gray-300 rounded-full dark:bg-gray-600"></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default HomeCardSkeleton;
