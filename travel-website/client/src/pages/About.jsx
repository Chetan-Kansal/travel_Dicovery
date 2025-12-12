import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Hero Section */}
            <div className="relative h-[60vh] overflow-hidden bg-gradient-to-br from-black to-gray-900">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
                        alt="About Us"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
                    <div>
                        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">About Travel</h1>
                        <p className="text-2xl text-gray-300 font-light max-w-2xl mx-auto">
                            Your gateway to the world's most incredible destinations
                        </p>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Mission</h2>
                            <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                We believe that travel has the power to transform lives, broaden perspectives, and create lasting memories. Our mission is to inspire and empower travelers to explore the world's most breathtaking destinations.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                From ancient wonders to modern marvels, we curate the finest experiences to help you discover the beauty and diversity of our planet.
                            </p>
                        </div>
                        <div className="rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"
                                alt="Travel Mission"
                                className="w-full h-[400px] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-24 bg-black text-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-16">By the Numbers</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        <div className="text-center">
                            <div className="text-6xl font-bold mb-2">30+</div>
                            <div className="text-gray-400 text-lg">Destinations</div>
                        </div>
                        <div className="text-center">
                            <div className="text-6xl font-bold mb-2">24+</div>
                            <div className="text-gray-400 text-lg">Countries</div>
                        </div>
                        <div className="text-center">
                            <div className="text-6xl font-bold mb-2">5</div>
                            <div className="text-gray-400 text-lg">Categories</div>
                        </div>
                        <div className="text-center">
                            <div className="text-6xl font-bold mb-2">24/7</div>
                            <div className="text-gray-400 text-lg">Support</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 max-w-6xl">
                    <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="text-6xl mb-6">🌍</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Sustainability</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We promote responsible travel that respects local cultures and preserves natural environments for future generations.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="text-6xl mb-6">✨</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Authenticity</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We showcase genuine experiences and hidden gems, helping you discover the true essence of each destination.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="text-6xl mb-6">🤝</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Community</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We support local communities and encourage travelers to engage meaningfully with the places they visit.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-24 bg-black text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-5xl md:text-6xl font-bold mb-8">Ready to Start Exploring?</h2>
                    <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light">
                        Join thousands of travelers discovering the world's most amazing destinations
                    </p>
                    <Link
                        to="/explore"
                        className="inline-block bg-white text-black px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
                    >
                        Explore Destinations
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
