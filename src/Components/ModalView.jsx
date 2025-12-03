import React from 'react'
import ReactDOM from 'react-dom';
import Modal from 'react-modal';
import { useSelector, useDispatch } from 'react-redux';
import { HandleModal } from '../Featurs/modalSlice';
import { selectCurrentHouse } from '../Featurs/houseSlice';
import { IoLocationSharp } from 'react-icons/io5';
import { FaDollarSign } from 'react-icons/fa';
const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
    },
};

// Make sure to bind modal to your appElement (https://reactcommunity.org/react-modal/accessibility/)
Modal.setAppElement('#root');

const ModalView = () => {

    const isOpen = useSelector((state) => state.modal.isOpen);
    const dispatch = useDispatch();
    const currentHouse = useSelector((state) => state.house.currentHouse);




    function closeModal() {
        dispatch(HandleModal())
    }
    return (
        <div>
            {/* <button onClick={openModal}>Open Modal</button> */}
            <Modal
                isOpen={isOpen}

                onRequestClose={closeModal}
                style={customStyles}
                contentLabel="Example Modal"
            >
                <div className="flex flex-col md:flex-row md:space-x-6 p-4 bg-white rounded-2xl shadow">
                    {/* Main Image */}
                    <div className="md:w-1/2 w-full">
                        <img
                            src={currentHouse?.images}
                            className="w-full h-64 md:h-80 rounded-xl object-cover shadow-md hover:scale-105 transition-transform duration-300"
                            alt=""
                        />
                    </div>

                    {/* Details */}
                    <div className="md:w-1/2 w-full flex flex-col justify-between mt-4 md:mt-0">

                        {/* Location & Price */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-2">
                                <IoLocationSharp className="text-lg text-gray-500" />
                                <p className="text-xl md:text-base font-bold text-gray-600">
                                    {currentHouse?.location.city}, {currentHouse?.location.district}
                                </p>
                            </div>
                            <div className="flex items-center space-x-1">
                                <span className="text-xl font-bold text-gray-500">Price:</span>
                                <p className="text-xl font-bold text-red-500">${currentHouse?.price}</p>
                            </div>
                        </div>

                        {/* Rooms & Baths Gallery */}
                        <div className="flex flex-col md:flex-row md:space-x-4">

                            {/* Beds */}
                            <div className="flex-1 bg-gray-50 p-3 rounded-xl shadow-inner">
                                <h2 className="text-md md:text-lg font-semibold text-gray-700 text-center mb-2">
                                    House Rooms
                                </h2>
                                <div className="grid grid-cols-2 gap-2">
                                    {currentHouse?.bedImg.map((bedImg, index) => (
                                        <img
                                            key={index}
                                            src={bedImg}
                                            alt=""
                                            className="w-full h-24 md:h-28 object-cover rounded-lg shadow-sm hover:scale-105 transition-transform duration-300"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Baths */}
                            <div className="flex-1 bg-gray-50 p-3 rounded-xl shadow-inner mt-4 md:mt-0">
                                <h2 className="text-md md:text-lg font-semibold text-gray-700 text-center mb-2">
                                    House Baths
                                </h2>
                                <div className="grid grid-cols-2 gap-2">
                                    {currentHouse?.bathsImg.map((bathsImg, index) => (
                                        <img
                                            key={index}
                                            src={bathsImg}
                                            alt=""
                                            className="w-full h-24 md:h-28 object-cover rounded-lg shadow-sm hover:scale-105 transition-transform duration-300"
                                        />
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </Modal>
        </div>
    )
}

export default ModalView