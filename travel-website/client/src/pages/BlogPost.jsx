import React from 'react';
import { useParams, Link } from 'react-router-dom';

const blogPostsData = [
    {
        id: 1,
        title: "The Magic of Kyoto in Autumn",
        excerpt: "Discover the breathtaking colors of fall in Japan's ancient capital, from Fushimi Inari to the Golden Pavilion.",
        author: "Sarah Jenkins",
        date: "Oct 15, 2024",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
        category: "Travel Guide",
        readTime: "5 min read",
        content: `
      <h2>Introduction</h2>
      <p>Kyoto in autumn is a spectacle of nature's artistry. As the leaves transform into brilliant shades of red, orange, and gold, the ancient capital of Japan becomes a photographer's paradise and a traveler's dream.</p>
      
      <h2>Best Places to Visit</h2>
      <p><strong>Fushimi Inari Shrine:</strong> The famous thousand torii gates create a mesmerizing tunnel of vermilion that contrasts beautifully with the autumn foliage. Early morning visits offer the best light and fewer crowds.</p>
      
      <p><strong>Kinkaku-ji (Golden Pavilion):</strong> The golden temple reflecting in the pond, surrounded by autumn colors, creates one of the most iconic views in Japan.</p>
      
      <p><strong>Arashiyama Bamboo Grove:</strong> While bamboo stays green year-round, the surrounding maple trees provide stunning autumn colors that complement the towering bamboo stalks.</p>
      
      <h2>Best Time to Visit</h2>
      <p>Peak autumn colors typically occur from mid-November to early December. However, this can vary by a week or two depending on the weather. Check local forecasts for the most accurate predictions.</p>
      
      <h2>Travel Tips</h2>
      <ul>
        <li>Book accommodations well in advance - autumn is peak tourist season</li>
        <li>Consider purchasing a Kyoto bus pass for unlimited travel</li>
        <li>Visit popular spots early in the morning or late afternoon to avoid crowds</li>
        <li>Bring layers - autumn weather can be unpredictable</li>
      </ul>
    `
    },
    {
        id: 2,
        title: "Hidden Gems of the Mediterranean",
        excerpt: "Beyond Santorini and Rome: Exploring the untouched villages and secret beaches of Southern Europe.",
        author: "Marco Rossi",
        date: "Sep 28, 2024",
        image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0",
        category: "Inspiration",
        readTime: "7 min read",
        content: `
      <h2>Discovering the Undiscovered</h2>
      <p>While millions flock to Santorini's blue domes and Rome's Colosseum, the Mediterranean holds countless hidden treasures waiting to be explored by adventurous travelers.</p>
      
      <h2>Cinque Terre's Lesser-Known Neighbor: Portovenere</h2>
      <p>Just south of the famous Cinque Terre lies Portovenere, a UNESCO World Heritage site that offers similar charm with far fewer crowds. The colorful houses, medieval castle, and stunning coastal views rival its more famous neighbor.</p>
      
      <h2>Albania's Riviera</h2>
      <p>The Albanian Riviera remains one of Europe's best-kept secrets. Crystal-clear waters, pristine beaches, and dramatic mountain backdrops create a stunning landscape. Visit Himara and Dhermi for the best beach experiences.</p>
      
      <h2>Croatia's Vis Island</h2>
      <p>While Dubrovnik and Split attract the masses, Vis Island offers authentic Croatian island life. This former military base only opened to tourism in 1989, preserving its natural beauty and traditional culture.</p>
      
      <h2>Getting There</h2>
      <p>Most of these destinations are accessible by ferry, bus, or short flights from major European cities. Renting a car gives you the most flexibility to explore at your own pace.</p>
    `
    },
    {
        id: 3,
        title: "A Culinary Journey Through India",
        excerpt: "From street food in Delhi to royal feasts in Jaipur, experience the diverse and vibrant flavors of India.",
        author: "Priya Sharma",
        date: "Nov 02, 2024",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
        category: "Food & Culture",
        readTime: "6 min read",
        content: `
      <h2>A Nation of Flavors</h2>
      <p>India's culinary landscape is as diverse as its culture, with each region offering unique dishes, spices, and cooking techniques that have evolved over thousands of years.</p>
      
      <h2>Delhi: Street Food Paradise</h2>
      <p><strong>Chandni Chowk:</strong> This historic market is a street food lover's dream. Don't miss the parathas at Paranthe Wali Gali, where shops have been serving these stuffed flatbreads for generations.</p>
      
      <p><strong>Must-Try Dishes:</strong></p>
      <ul>
        <li>Chole Bhature - Spicy chickpeas with fried bread</li>
        <li>Aloo Tikki - Crispy potato patties</li>
        <li>Jalebi - Sweet, crispy spirals soaked in syrup</li>
      </ul>
      
      <h2>Jaipur: Royal Cuisine</h2>
      <p>The Pink City offers a taste of royal Rajasthani cuisine. Traditional thalis (platters) feature dal baati churma, laal maas (spicy mutton curry), and ker sangri (desert beans and berries).</p>
      
      <h2>Food Safety Tips</h2>
      <ul>
        <li>Eat at busy stalls with high turnover</li>
        <li>Drink bottled water only</li>
        <li>Start with mild spices and work your way up</li>
        <li>Carry digestive aids just in case</li>
      </ul>
    `
    },
    {
        id: 4,
        title: "Solo Travel: A Beginner's Guide",
        excerpt: "Tips, tricks, and safety advice for embarking on your first solo adventure around the globe.",
        author: "Alex Chen",
        date: "Aug 10, 2024",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
        category: "Tips",
        readTime: "8 min read",
        content: `
      <h2>Why Travel Solo?</h2>
      <p>Solo travel offers unparalleled freedom, self-discovery, and the opportunity to step out of your comfort zone. It's a transformative experience that builds confidence and creates lasting memories.</p>
      
      <h2>Choosing Your First Destination</h2>
      <p>For first-time solo travelers, consider destinations known for safety and ease of navigation:</p>
      <ul>
        <li><strong>Japan:</strong> Extremely safe, efficient public transport, and helpful locals</li>
        <li><strong>New Zealand:</strong> English-speaking, outdoor adventures, friendly culture</li>
        <li><strong>Portugal:</strong> Affordable, safe, and perfect for solo exploration</li>
        <li><strong>Iceland:</strong> Safe, stunning nature, and easy to navigate</li>
      </ul>
      
      <h2>Safety First</h2>
      <p><strong>Before You Go:</strong></p>
      <ul>
        <li>Share your itinerary with family or friends</li>
        <li>Register with your embassy</li>
        <li>Get comprehensive travel insurance</li>
        <li>Make copies of important documents</li>
      </ul>
      
      <p><strong>While Traveling:</strong></p>
      <ul>
        <li>Trust your instincts</li>
        <li>Stay in well-reviewed accommodations</li>
        <li>Keep valuables secure</li>
        <li>Stay connected - get a local SIM card</li>
      </ul>
      
      <h2>Meeting People</h2>
      <p>Solo doesn't mean lonely! Stay in hostels, join walking tours, use apps like Meetup, or take cooking classes to connect with fellow travelers and locals.</p>
    `
    },
    {
        id: 5,
        title: "Sustainable Tourism: Travel Responsibly",
        excerpt: "Learn how to minimize your footprint and support local communities while exploring the world's wonders.",
        author: "Emma Green",
        date: "Jul 22, 2024",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09",
        category: "Eco Travel",
        readTime: "6 min read",
        content: `
      <h2>The Impact of Tourism</h2>
      <p>Tourism can be a force for good, supporting local economies and preserving cultural heritage. However, irresponsible tourism can damage environments, exploit communities, and erode authentic cultures.</p>
      
      <h2>Principles of Sustainable Travel</h2>
      
      <h3>1. Reduce Your Carbon Footprint</h3>
      <ul>
        <li>Choose direct flights when possible</li>
        <li>Use public transportation at your destination</li>
        <li>Consider train travel for shorter distances</li>
        <li>Offset unavoidable emissions</li>
      </ul>
      
      <h3>2. Support Local Economies</h3>
      <ul>
        <li>Stay in locally-owned accommodations</li>
        <li>Eat at local restaurants</li>
        <li>Buy from local artisans</li>
        <li>Hire local guides</li>
      </ul>
      
      <h3>3. Respect Local Cultures</h3>
      <ul>
        <li>Learn basic phrases in the local language</li>
        <li>Dress appropriately for cultural sites</li>
        <li>Ask permission before photographing people</li>
        <li>Research local customs and traditions</li>
      </ul>
      
      <h3>4. Minimize Waste</h3>
      <ul>
        <li>Bring a reusable water bottle and shopping bag</li>
        <li>Refuse single-use plastics</li>
        <li>Choose accommodations with recycling programs</li>
        <li>Leave no trace in natural areas</li>
      </ul>
      
      <h2>Certifications to Look For</h2>
      <p>When booking tours and accommodations, look for certifications like Green Globe, EarthCheck, or Rainforest Alliance to ensure sustainable practices.</p>
    `
    },
    {
        id: 6,
        title: "The Ultimate Packing List for 2024",
        excerpt: "Everything you need to pack for your next big trip, from tech gadgets to essential clothing items.",
        author: "David Miller",
        date: "Dec 05, 2024",
        image: "https://images.unsplash.com/photo-1553531384-cc64ac80f931",
        category: "Gear",
        readTime: "4 min read",
        content: `
      <h2>Pack Smart, Travel Light</h2>
      <p>The key to stress-free travel is packing efficiently. Here's a comprehensive guide to what you actually need for your trip.</p>
      
      <h2>Essential Tech</h2>
      <ul>
        <li><strong>Universal Adapter:</strong> A must-have for international travel</li>
        <li><strong>Power Bank:</strong> 20,000mAh minimum for long days</li>
        <li><strong>Noise-Canceling Headphones:</strong> Essential for flights and trains</li>
        <li><strong>E-Reader:</strong> Lighter than books, holds thousands of titles</li>
        <li><strong>Portable WiFi Hotspot:</strong> Stay connected anywhere</li>
      </ul>
      
      <h2>Clothing Essentials</h2>
      <p><strong>The Capsule Wardrobe Approach:</strong></p>
      <ul>
        <li>3-4 tops that mix and match</li>
        <li>2 pairs of pants/shorts</li>
        <li>1 versatile jacket</li>
        <li>1 pair of comfortable walking shoes</li>
        <li>1 pair of sandals or dress shoes</li>
        <li>Underwear and socks for 5-7 days</li>
      </ul>
      
      <h2>Toiletries</h2>
      <ul>
        <li>Travel-sized containers (TSA compliant)</li>
        <li>Solid toiletries to save space and avoid leaks</li>
        <li>Sunscreen and insect repellent</li>
        <li>Basic first aid kit</li>
        <li>Prescription medications (in original containers)</li>
      </ul>
      
      <h2>Documents & Money</h2>
      <ul>
        <li>Passport (check expiration date!)</li>
        <li>Visa documents if required</li>
        <li>Travel insurance information</li>
        <li>Credit cards (notify your bank of travel plans)</li>
        <li>Some local currency</li>
        <li>Digital and physical copies of important documents</li>
      </ul>
      
      <h2>Pro Tips</h2>
      <ul>
        <li>Use packing cubes to organize and compress</li>
        <li>Wear your bulkiest items on the plane</li>
        <li>Pack a change of clothes in your carry-on</li>
        <li>Leave room for souvenirs</li>
      </ul>
    `
    }
];

const BlogPost = () => {
    const { id } = useParams();
    const post = blogPostsData.find(p => p.id === parseInt(id));

    if (!post) {
        return (
            <div className="min-h-screen bg-white pt-32 px-6">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                    <Link to="/blog" className="text-blue-600 hover:underline">← Back to Blog</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-24">
            {/* Hero Image */}
            <div className="relative h-[60vh] overflow-hidden">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-12">
                    <div className="container mx-auto max-w-4xl">
                        <span className="inline-block bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
                            {post.category}
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-6 text-white/90">
                            <span>{post.author}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <article className="container mx-auto max-w-4xl px-6 py-16">
                <div
                    className="prose prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-gray-900
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
            prose-ul:my-6 prose-li:text-gray-700
            prose-strong:text-gray-900 prose-strong:font-bold"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Author Bio */}
                <div className="mt-16 pt-8 border-t border-gray-200">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                            {post.author.charAt(0)}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">{post.author}</h3>
                            <p className="text-gray-600">Travel Writer & Photographer</p>
                        </div>
                    </div>
                </div>

                {/* Back to Blog */}
                <div className="mt-12 text-center">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-black font-bold hover:text-blue-600 transition-colors"
                    >
                        ← Back to All Articles
                    </Link>
                </div>
            </article>
        </div>
    );
};

export default BlogPost;
