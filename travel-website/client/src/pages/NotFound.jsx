import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-6">
            <div className="text-center max-w-2xl">
                <div className="text-9xl font-bold text-black mb-8">404</div>
                <h1 className="text-5xl font-bold text-gray-900 mb-6">Page Not Found</h1>
                <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                    Oops! The page you're looking for seems to have wandered off on its own adventure.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link
                        to="/"
                        className="inline-block bg-black text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl"
                    >
                        Go Home
                    </Link>
                    <Link
                        to="/explore"
                        className="inline-block bg-gray-100 text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                    >
                        Explore Destinations
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
