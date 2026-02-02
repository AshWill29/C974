import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const Careers = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Careers</h1>
                <p className="text-xl text-gray-600 mb-6">
                    Join our team and help shape the future of transportation.
                </p>
                <div className="space-y-6">
                    <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold mb-2">Senior Software Engineer</h3>
                        <p className="text-gray-500 mb-4">Remote • Full-time</p>
                        <button className="text-blue-600 font-semibold hover:underline">View Details</button>
                    </div>
                    <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold mb-2">Product Manager</h3>
                        <p className="text-gray-500 mb-4">New York, NY • Full-time</p>
                        <button className="text-blue-600 font-semibold hover:underline">View Details</button>
                    </div>
                    <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold mb-2">Customer Support Specialist</h3>
                        <p className="text-gray-500 mb-4">Remote • Full-time</p>
                        <button className="text-blue-600 font-semibold hover:underline">View Details</button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Careers
