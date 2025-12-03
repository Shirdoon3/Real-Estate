import React from 'react'

import { IoLocationSharp } from 'react-icons/io5'
import { FaBed, FaBath } from 'react-icons/fa'
import { IoCropOutline } from 'react-icons/io5'
import { useDispatch } from 'react-redux'
import { HandleModal } from '../../Featurs/modalSlice'
import { selectCurrentHouse } from '../../Featurs/houseSlice'
import data from '../../assets/houses.json'
import HomeCardSkeleton from '../HomeCardSkeleton'

const House = () => {
    const dispatch = useDispatch();

    // const house = data;
    // console.log(house)
    const openModal = (house) => {
        dispatch(selectCurrentHouse(house));
        dispatch(HandleModal())
    }

    return (
        <div className='max-w-6xl mx-auto px-4 md:px-6 lg:px-8 my-12'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    data.map((house) => (
                        <div key={house.id} className="rounded-xl overflow-hidden shadow hover:shadow-lg bg-white transition duration-500"
                            onClick={() => openModal(house)}
                        >

                            {/* Sawirka & Badhamada */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    className="w-full h-full object-cover"
                                    src={house.images}
                                    alt={house.title}
                                />
                                <div className="absolute top-4 left-4 flex space-x-2">
                                    <span className="bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                                        For Sale
                                    </span>
                                    <span className="bg-yellow-400 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                                        Featured
                                    </span>
                                </div>
                            </div>

                            {/* Macluumaadka Guriga */}
                            <div className="p-4 bg-white">

                                <h2 className="text-lg font-bold text-gray-900 mb-1">
                                    {house.title}
                                </h2>

                                <div className="flex items-center text-gray-500 mb-3">
                                    <IoLocationSharp className="text-md mr-1.5 text-gray-600" />
                                    <p className="text-sm">{house.location.city}, {house.location.district}</p>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end pt-2">
                                    <p className="text-xl font-extrabold text-red-500 mb-2 sm:mb-0">
                                        ${house.price}
                                    </p>

                                    <div className="flex items-center space-x-4 text-gray-600">
                                        <div className="flex items-center">
                                            <FaBed className="text-lg mr-1 text-gray-500" />
                                            <span className="text-md font-bold">{house.beds}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaBath className="text-lg mr-1 text-gray-500" />
                                            <span className="text-md font-bold">{house.baths}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <IoCropOutline className="text-lg mr-1 text-gray-500" />
                                            <span className="text-md font-bold">{house.area} sqft</span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default House