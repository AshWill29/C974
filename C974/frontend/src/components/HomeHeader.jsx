import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCar, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const HomeHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 md:py-4">
                <div className="flex justify-between items-center relative">

                    {/* Left Section: Mobile Menu & Desktop Nav */}
                    <div className="flex items-center">
                        <button
                            className="md:hidden text-gray-700 focus:outline-none mr-4"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>

                        <nav className="hidden md:flex items-center space-x-6">
                            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</Link>
                            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</a>
                            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Services</a>
                            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</a>
                        </nav>
                    </div>

                    {/* Logo - Centered Absolutely */}
                    <div className="flex items-center absolute left-1/2 transform -translate-x-1/2">
                        <Link to="/" className="flex items-center space-x-2">
                            <FaCar className="text-blue-600 text-2xl md:text-3xl" />
                            <span className="text-xl md:text-2xl font-bold text-blue-800">
                                REXDRIVES
                            </span>
                        </Link>
                    </div>

                    {/* Right Section: Auth Buttons */}
                    <div className="flex items-center space-x-3">
                        <Link
                            to="/login"
                            className="hidden md:inline-block text-blue-600 hover:text-blue-800 font-medium px-4 py-2 transition-colors"
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-white border-t border-gray-100"
                    >
                        <div className="px-4 py-2 space-y-1">
                            <a href="#" className="block py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg">Home</a>
                            <a href="#" className="block py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg">About</a>
                            <a href="#" className="block py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg">Services</a>
                            <a href="#" className="block py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg">Contact</a>
                            <div className="border-t border-gray-100 my-2 pt-2 flex flex-col space-y-2">
                                <Link
                                    to="/login"
                                    className="block py-2 px-4 text-center text-blue-600 font-medium border border-blue-600 rounded-lg"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    className="block py-2 px-4 text-center bg-blue-600 text-white font-medium rounded-lg"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Register
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default HomeHeader;
