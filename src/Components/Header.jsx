import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineMenu, HiX } from 'react-icons/hi'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    return (
        <div className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide">
                        Real<span className="text-gray-900">Estate</span>
                    </h1>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 hover:scale-105 transition-all duration-300">
                            Home
                        </Link>
                        <Link to="/about" className="text-gray-700 font-medium hover:text-blue-600 hover:scale-105 transition-all duration-300">
                            About
                        </Link>
                        <Link to="/house" className="text-gray-700 font-medium hover:text-blue-600 hover:scale-105 transition-all duration-300">
                            House
                        </Link>
                        <Link to="/contact" className="text-gray-700 font-medium hover:text-blue-600 hover:scale-105 transition-all duration-300">
                            Contact
                        </Link>
                        <button className="bg-blue-600 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-700 hover:scale-105 transition-all duration-300">
                            Login
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
                            {isOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden flex flex-col space-y-4 pb-4">
                        <Link to="/" onClick={toggleMenu} className="text-gray-700 font-medium hover:text-blue-600 transition">
                            Home
                        </Link>
                        <Link to="/about" onClick={toggleMenu} className="text-gray-700 font-medium hover:text-blue-600 transition">
                            About
                        </Link>
                        <Link to="/house" onClick={toggleMenu} className="text-gray-700 font-medium hover:text-blue-600 transition">
                            House
                        </Link>
                        <Link to="/contact" onClick={toggleMenu} className="text-gray-700 font-medium hover:text-blue-600 transition">
                            Contact
                        </Link>
                        <button className="bg-blue-600 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-700 transition" onClick={toggleMenu}>
                            Login
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Header
