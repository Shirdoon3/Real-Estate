import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { IoHomeOutline, IoArrowUpCircleOutline } from 'react-icons/io5'; // Icon-ka Home iyo Scroll-to-Top

const Footer = () => {
    // Xogta Link-yada Degdega ah
    const quickLinks = [
        { name: 'About', href: '#' },
        { name: 'Contact', href: '#' },
        { name: 'FAQ\'s', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Pricing Plans', href: '#' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms & Conditions', href: '#' },
    ];

    // Xogta Magaalooyinka (Discover)
    const cities = ['Miami', 'New York', 'Chicago', 'Florida', 'Los Angeles', 'San Diego'];

    return (
        // Midabka dambe waa bg-blue-700 sidaad codsatay
        <footer className="bg-blue-700 text-white pt-12 pb-6 relative">
            <div className="container mx-auto max-w-7xl px-6 lg:px-12">

                {/* Qaybta Sare (Logo, Social Media, iyo Navigation) */}
                <div className="flex flex-col lg:flex-row justify-between border-b border-blue-600 pb-10 mb-8">

                    {/* Logo & Social Media Group */}
                    <div className="flex justify-between w-full lg:w-auto mb-8 lg:mb-0">

                        {/* Logo */}
                        <div className="flex items-center space-x-2">
                            <IoHomeOutline className="text-3xl" />
                            <p className="text-2xl font-bold">JustHome</p>
                        </div>

                        {/* Follow Us (Social Media) */}
                        <div className="flex lg:hidden items-center space-x-4">
                            <FaFacebookF className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaTwitter className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaInstagram className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaLinkedinIn className="text-xl hover:text-blue-200 cursor-pointer" />
                        </div>
                    </div>

                    {/* Qaybta Qoraalka 'FOLLOW US' iyo Iconska (Desktop Only) */}
                    <div className="hidden lg:flex flex-col items-end space-y-2">
                        {/* <p className="text-xs tracking-widest uppercase rotate-90 transform origin-bottom-right absolute right-12 top-10">
                            FOLLOW US
                        </p> */}
                        <div className="flex space-x-4">
                            <FaFacebookF className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaTwitter className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaInstagram className="text-xl hover:text-blue-200 cursor-pointer" />
                            <FaLinkedinIn className="text-xl hover:text-blue-200 cursor-pointer" />
                        </div>
                    </div>
                </div>

                {/* Qaybta Dhexe (Links-ka iyo Xogta) */}
                <div className="grid grid-cols-2 gap-8 md:grid-cols-6 lg:gap-12">

                    {/* 1. Subscribe */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Subscribe</h4>
                        <div className="flex items-center mb-2">
                            <input
                                type="email"
                                placeholder="Your E-mail"
                                className="p-3 text-sm rounded-l bg-blue-600 text-white placeholder-blue-200 focus:outline-none w-full"
                            />
                            <button className="bg-blue-800 p-3 rounded-r text-sm font-medium hover:bg-blue-900 transition duration-150">
                                Send →
                            </button>
                        </div>
                        <p className="text-xs text-blue-200 mt-4 max-w-[200px]">
                            Subscribe to our newsletter to receive our weekly feed.
                        </p>
                    </div>

                    {/* 2. Discover (Magaalooyinka) */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Discover</h4>
                        <ul className="space-y-2 text-sm text-blue-200">
                            {cities.map((city) => (
                                <li key={city}>
                                    <a href="#" className="hover:text-white transition duration-150">{city}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-blue-200">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="hover:text-white transition duration-150">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 4. Contact Us */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Contact Us</h4>
                        <p className="text-sm text-blue-200 mb-2">hi@justhome.com</p>
                        <p className="text-sm text-blue-200">(123) 456-7890</p>
                    </div>

                    {/* 5. Our Address */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Our Address</h4>
                        <p className="text-sm text-blue-200">99 Fifth Avenue, 3rd Floor</p>
                        <p className="text-sm text-blue-200">San Francisco, CA 1680</p>
                    </div>

                    {/* 6. Get the app */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase">Get the app</h4>
                        <div className="space-y-3">
                            {/* Apple Store Button */}
                            <button className="flex items-center justify-center w-full bg-gray-800 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition duration-150">
                                <FaApple className="mr-2 text-lg" />
                                <span className="text-xs font-semibold">Download on the <br /> **Apple Store**</span>
                            </button>
                            {/* Google Play Button */}
                            <button className="flex items-center justify-center w-full bg-gray-800 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition duration-150">
                                <FaGooglePlay className="mr-2 text-lg" />
                                <span className="text-xs font-semibold">Get it on <br /> **Google Play**</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Qaybta Hoose (Copyright) */}
                <div className="text-center pt-8 border-t border-blue-600 mt-10">
                    <p className="text-xs text-blue-200">Copyright © 2025. JustHome</p>
                </div>
            </div>

            {/* Scroll to Top Button (Iconka Sare) */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="absolute bottom-4 right-4 bg-blue-800 p-2 rounded-full hover:bg-blue-900 transition duration-150 focus:outline-none"
                aria-label="Scroll to top"
            >
                <IoArrowUpCircleOutline className="w-6 h-6 text-white" />
            </button>
        </footer>
    );
};

export default Footer;