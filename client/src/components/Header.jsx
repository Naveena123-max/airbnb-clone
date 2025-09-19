// Header.jsx
import React from "react";
import { FaSearch, FaGlobe, FaBars, FaUserCircle } from "react-icons/fa";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="text-red-500 font-bold text-2xl cursor-pointer">
                    Airbnb
                </div>

                {/* Combo Search Bar */}
                <div className="hidden md:flex items-center border rounded-full shadow-sm overflow-hidden cursor-pointer">
                    {/* Location */}
                    <div className="px-4 py-2 hover:bg-gray-100">
                        <span className="font-medium">Anywhere</span>
                    </div>

                    <div className="border-l h-8"></div>

                    {/* Dates */}
                    <div className="px-4 py-2 hover:bg-gray-100">
                        <span className="font-medium">Any week</span>
                    </div>

                    <div className="border-l h-8"></div>

                    {/* Guests */}
                    <div className="flex items-center px-4 py-2 hover:bg-gray-100">
                        <span className="text-gray-500">Add guests</span>
                        <div className="ml-3 bg-red-500 text-white p-2 rounded-full">
                            <FaSearch size={12} />
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center space-x-4">
                    <p className="hidden md:inline cursor-pointer">Become a host</p>
                    <FaGlobe className="cursor-pointer" />

                    <div className="flex items-center border rounded-full p-2 space-x-2 cursor-pointer hover:shadow-md">
                        <FaBars />
                        <FaUserCircle className="text-gray-500" size={24} />
                    </div>
                </div>
            </div>

            {/* Mobile Search (below logo) */}
            <div className="md:hidden px-6 pb-3">
                <div className="flex items-center border rounded-full px-4 py-2 shadow-sm hover:shadow-md cursor-pointer">
                    <FaSearch className="text-gray-500 mr-2" size={14} />
                    <span className="text-sm text-gray-500">Where to?</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
