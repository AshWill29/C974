import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const ContactUs = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
                <p className="text-xl text-gray-600 text-center mb-12">
                    Have questions? We're here to help.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <FaPhone className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <h3 className="font-bold">Phone</h3>
                                    <p className="text-gray-600">+1 (555) 123-4567</p>
                                    <p className="text-gray-500 text-sm">Mon-Fri 9am-6pm</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FaEnvelope className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <h3 className="font-bold">Email</h3>
                                    <p className="text-gray-600">support@ridesharepro.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FaMapMarkerAlt className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <h3 className="font-bold">Office</h3>
                                    <p className="text-gray-600">123 Innovation Dr.<br />Tech City, TC 90210</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
                        <form className="space-y-4">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 h-32" placeholder="How can we help?"></textarea>
                            </div>
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default ContactUs
