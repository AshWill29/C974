import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const Blog = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Blog</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-48 bg-blue-100 flex items-center justify-center text-blue-500 font-bold text-xl">Image Placeholder</div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">Top 10 Travel Tips for Business Pros</h3>
                            <p className="text-gray-600 mb-4">Maximize your productivity while on the road with these essential travel hacks.</p>
                            <button className="text-blue-600 font-semibold hover:underline">Read More</button>
                        </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-48 bg-green-100 flex items-center justify-center text-green-500 font-bold text-xl">Image Placeholder</div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">Driver Spotlight: Meet Sarah</h3>
                            <p className="text-gray-600 mb-4">Sarah shares her story of freedom and financial independence driving with RideShare Pro.</p>
                            <button className="text-blue-600 font-semibold hover:underline">Read More</button>
                        </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-48 bg-yellow-100 flex items-center justify-center text-yellow-500 font-bold text-xl">Image Placeholder</div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">Safety Features You Should Know</h3>
                            <p className="text-gray-600 mb-4">A deep dive into the safety technology that keeps you protected on every trip.</p>
                            <button className="text-blue-600 font-semibold hover:underline">Read More</button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Blog
