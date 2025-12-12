import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
    {
        id: 1,
        title: "The Magic of Kyoto in Autumn",
        excerpt: "Discover the breathtaking colors of fall in Japan's ancient capital, from Fushimi Inari to the Golden Pavilion.",
        author: "Sarah Jenkins",
        date: "Oct 15, 2024",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
        category: "Travel Guide",
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "Hidden Gems of the Mediterranean",
        excerpt: "Beyond Santorini and Rome: Exploring the untouched villages and secret beaches of Southern Europe.",
        author: "Marco Rossi",
        date: "Sep 28, 2024",
        image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0",
        category: "Inspiration",
        readTime: "7 min read"
    },
    {
        id: 3,
        title: "A Culinary Journey Through India",
        excerpt: "From street food in Delhi to royal feasts in Jaipur, experience the diverse and vibrant flavors of India.",
        author: "Priya Sharma",
        date: "Nov 02, 2024",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
        category: "Food & Culture",
        readTime: "6 min read"
    },
    {
        id: 4,
        title: "Solo Travel: A Beginner's Guide",
        excerpt: "Tips, tricks, and safety advice for embarking on your first solo adventure around the globe.",
        author: "Alex Chen",
        date: "Aug 10, 2024",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
        category: "Tips",
        readTime: "8 min read"
    },
    {
        id: 5,
        title: "Sustainable Tourism: Travel Responsibly",
        excerpt: "Learn how to minimize your footprint and support local communities while exploring the world's wonders.",
        author: "Emma Green",
        date: "Jul 22, 2024",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09",
        category: "Eco Travel",
        readTime: "6 min read"
    },
    {
        id: 6,
        title: "The Ultimate Packing List for 2024",
        excerpt: "Everything you need to pack for your next big trip, from tech gadgets to essential clothing items.",
        author: "David Miller",
        date: "Dec 05, 2024",
        image: "https://images.unsplash.com/photo-1553531384-cc64ac80f931",
        category: "Gear",
        readTime: "4 min read"
    }
];

const Blog = () => {
    return (
        <div className="min-h-screen bg-white font-sans pt-20">
            {/* Hero Section */}
            <div className="relative h-[70vh] overflow-hidden bg-gradient-to-br from-black to-gray-900">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1"
                        alt="Blog Hero"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    <span className="text-blue-300 font-bold tracking-[0.3em] uppercase mb-6 text-sm">
                        Travel Stories & Tips
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        The Explorer's<br />Journal
                    </h1>
                    <p className="text-xl text-gray-200 max-w-2xl font-light leading-relaxed">
                        Inspiration, guides, and stories from around the globe to fuel your wanderlust.
                    </p>
                </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="container mx-auto px-6 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {blogPosts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group flex flex-col h-full border border-gray-100"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1';
                                    }}
                                />
                                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-black uppercase tracking-wider shadow-lg">
                                    {post.category}
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-3">
                                    <span>{post.date}</span>
                                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500 font-medium">{post.author}</span>
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="inline-flex items-center text-black font-bold hover:text-blue-600 transition-colors group-hover:translate-x-2 duration-300"
                                    >
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Newsletter CTA */}
                <div className="mt-32 bg-black rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-blue-500 to-purple-500"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            Join Our Community
                        </h2>
                        <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto font-light">
                            Get the latest travel guides, tips, and inspiration delivered straight to your inbox.
                        </p>
                        <div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-4 focus:ring-white/30 text-gray-900 font-medium"
                            />
                            <button className="bg-white hover:bg-gray-100 text-black font-bold px-10 py-4 rounded-full transition-all shadow-xl hover:scale-105">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
