import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const Press = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Press</h1>
                <p className="text-xl text-gray-600 mb-8">
                    Latest news and updates from RideShare Pro.
                </p>
                <div className="grid gap-8">
                    <div className="border-b pb-8">
                        <span className="text-gray-500 text-sm">October 24, 2024</span>
                        <h3 className="text-2xl font-bold mt-2 mb-3">RideShare Pro Expands to 50 New Cities</h3>
                        <p className="text-gray-600">We are excited to announce our biggest expansion yet, bringing verified premium rides to more users across the country.</p>
                    </div>
                    <div className="border-b pb-8">
                        <span className="text-gray-500 text-sm">September 15, 2024</span>
                        <h3 className="text-2xl font-bold mt-2 mb-3">Introducing "Green Ride": Our Eco-Friendly Fleet</h3>
                        <p className="text-gray-600">Commitment to sustainability is core to our values. Today we launch our fully electric vehicle option.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Press
