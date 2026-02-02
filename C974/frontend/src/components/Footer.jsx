import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-12 px-4 md:px-10 lg:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">RideShare Pro</h3>
                    <p className="text-gray-400">
                        Premium ride-sharing service for modern transportation needs.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Company</h4>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/about-us" className="text-gray-400 hover:text-white transition-colors">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link to="/careers" className="text-gray-400 hover:text-white transition-colors">
                                Careers
                            </Link>
                        </li>
                        <li>
                            <Link to="/press" className="text-gray-400 hover:text-white transition-colors">
                                Press
                            </Link>
                        </li>
                        <li>
                            <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                                Blog
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Support</h4>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/help-center" className="text-gray-400 hover:text-white transition-colors">
                                Help Center
                            </Link>
                        </li>
                        <li>
                            <Link to="/safety" className="text-gray-400 hover:text-white transition-colors">
                                Safety
                            </Link>
                        </li>
                        <li>
                            <Link to="/community-guidelines" className="text-gray-400 hover:text-white transition-colors">
                                Community Guidelines
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact-us" className="text-gray-400 hover:text-white transition-colors">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Legal</h4>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/terms-of-services" className="text-gray-400 hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                        </li>
                        <li>
                            <Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link to="/cookie-policy" className="text-gray-400 hover:text-white transition-colors">
                                Cookie Policy
                            </Link>
                        </li>
                        <li>
                            <Link to="/licenses" className="text-gray-400 hover:text-white transition-colors">
                                Licenses
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
                <p>
                    © {new Date().getFullYear()} REXDRIVES Pro. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
