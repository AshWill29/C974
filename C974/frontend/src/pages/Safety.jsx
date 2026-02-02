import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'
import { FaUserShield, FaPhoneAlt, FaMapMarkedAlt } from 'react-icons/fa'

const Safety = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8 text-center">Your Safety is Our Priority</h1>
                <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                    We are committed to making every trip safe for both riders and drivers.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                            <FaUserShield />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Verified Drivers</h3>
                        <p className="text-gray-600">Every driver undergoes a comprehensive background check before joining our platform.</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                            <FaMapMarkedAlt />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Live Tracking</h3>
                        <p className="text-gray-600">Share your trip details with loved ones in real-time for added peace of mind.</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                            <FaPhoneAlt />
                        </div>
                        <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
                        <p className="text-gray-600">Our support team is available around the clock to assist you with any concerns.</p>
                    </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold mb-4">Emergency Assistance</h2>
                    <p className="text-gray-600 mb-4">In case of an emergency during a ride, you can use the in-app SOS button to contact local authorities immediately.</p>
                    <button className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition-colors">Learn More About SOS</button>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Safety
