import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const CommunityGuidelines = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Community Guidelines</h1>
                <div className="prose max-w-none text-gray-600">
                    <p className="text-xl mb-6">
                        To ensure a positive experience for everyone, we ask all members of our community to follow these guidelines.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Respect Each Other</h3>
                    <p className="mb-4">Treat everyone with respect and courtesy. Discriminatory behavior or harassment of any kind is strictly prohibited.</p>

                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Safety First</h3>
                    <p className="mb-4">Follow all traffic laws and safety regulations. Drivers should never drive under the influence, and riders should not distract drivers.</p>

                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Keep it Clean</h3>
                    <p className="mb-4">Respect the vehicle. Riders should not leave trash behind, and drivers should maintain a clean car.</p>

                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Be On Time</h3>
                    <p className="mb-4">Respect each other's time. Be ready when the driver arrives, and drivers should strive to arrive at the estimated time.</p>

                    <div className="mt-12 p-6 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                        <p className="font-semibold text-yellow-800">Violation of these guidelines may result in loss of access to the RideShare Pro platform.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default CommunityGuidelines
