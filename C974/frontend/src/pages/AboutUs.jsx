import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const AboutUs = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">About Us</h1>
                <p className="text-xl text-gray-600 mb-6">
                    RideShare Pro is dedicated to providing premium transportation solutions.
                </p>
                <p className="text-gray-600">
                    Our mission is to connect riders with professional drivers in a safe, reliable, and comfortable environment.
                    Founded in 2024, we have quickly grown to become a trusted name in the industry.
                </p>
            </div>
            <Footer />
        </div>
    )
}

export default AboutUs
