import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const HelpCenter = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Help Center</h1>
                <div className="mb-8">
                    <input type="text" placeholder="Search for help..." className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <h3 className="text-xl font-bold mb-2">Rider Issues</h3>
                        <p className="text-gray-600">Help with billing, lost items, and account settings.</p>
                    </div>
                    <div className="p-6 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <h3 className="text-xl font-bold mb-2">Driver Support</h3>
                        <p className="text-gray-600">Payments, vehicle requirements, and app issues.</p>
                    </div>
                    <div className="p-6 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <h3 className="text-xl font-bold mb-2">Safety Concerns</h3>
                        <p className="text-gray-600">Reporting incidents and emergency resources.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default HelpCenter
