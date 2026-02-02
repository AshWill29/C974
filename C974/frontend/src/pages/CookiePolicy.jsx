import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const CookiePolicy = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
                <div className="prose max-w-none text-gray-600">
                    <p className="mb-4">
                        This Cookie Policy explains how RideShare Pro uses cookies and similar technologies to recognize you when you visit our website.
                    </p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">What are cookies?</h3>
                    <p className="mb-4">
                        Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                    </p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Why do we use cookies?</h3>
                    <p className="mb-4">
                        We use first and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties.
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default CookiePolicy
