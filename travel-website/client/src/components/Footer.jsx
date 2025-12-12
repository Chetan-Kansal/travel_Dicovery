import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-bold mb-4">Travel</h2>
                        <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                            Discover the world's most breathtaking destinations and create unforgettable memories with our curated travel experiences.
                        </p>
                        <div className="flex gap-4">
                            {['📱', '🐦', '📷', '▶️'].map((icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl transition-colors"
                                    aria-label="Social media"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Discover */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Discover</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Destinations', path: '/explore' },
                                { name: 'Blog', path: '/blog' },
                                { name: 'About Us', path: '/about' },
                                { name: 'My Itinerary', path: '/itinerary' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link to={item.path} className="text-gray-400 hover:text-white transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="border-t border-white/10 pt-12 mb-12">
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                        <p className="text-gray-400 mb-6">Subscribe to our newsletter for travel tips, destination guides, and exclusive deals</p>
                        <div className="flex gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                            />
                            <button className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-100 transition-colors whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
                    <p>© 2024 Travel. All rights reserved. Crafted with ❤️ for travelers worldwide</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
