import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Compass, Heart, MessageCircle } from 'lucide-react';
import PostCard from '../components/posts/PostCard';
import useAuthStore from '../stores/authStore';
import axios from 'axios';
import { Post } from '../types/post';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const [posts, setPosts] = useState<Post[]>([]);

  // Fetch posts from backend
  useEffect(() => {
    axios.get('http://localhost:3031/api/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Error fetching posts:', err));
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/20"></div>
        </div>

        <div className="relative container mx-auto h-full flex flex-col justify-center items-start px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-2xl leading-tight mb-6">
            Share Your Journey, <span className="text-teal-400">Inspire Others</span>
          </h1>
          <p className="text-xl text-white/90 max-w-xl mb-8">
            Connect with travelers worldwide, document your adventures, and discover new destinations through a community of explorers.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to={isAuthenticated ? "/create" : "/register"}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center transition-colors"
            >
              {isAuthenticated ? "Share Your Story" : "Join the Community"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/explore"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-lg font-medium flex items-center transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>

        {/* Destination tags */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-8 overflow-x-auto">
          <div className="flex gap-2 px-4">
            {['Thailand', 'Italy', 'Japan', 'Peru', 'Morocco', 'Australia'].map((place) => (
              <Link
                key={place}
                to={`/explore?q=${place}`}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-sm font-medium flex items-center transition-colors whitespace-nowrap"
              >
                <MapPin className="mr-1 h-3 w-3" />
                {place}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Featured Posts */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Featured Stories</h2>
              <Link
                to="/explore"
                className="text-teal-600 hover:text-teal-700 font-medium flex items-center"
              >
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-12">How ExploreMate Works</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="bg-teal-100 p-4 rounded-full mb-6">
                  <Compass className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Discover Places</h3>
                <p className="text-gray-600">
                  Find new destinations and travel inspiration from our global community of travelers.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="bg-amber-100 p-4 rounded-full mb-6">
                  <Heart className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Share Journeys</h3>
                <p className="text-gray-600">
                  Document your travels with photos, tips, and stories to inspire fellow explorers.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="bg-indigo-100 p-4 rounded-full mb-6">
                  <MessageCircle className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Connect & Learn</h3>
                <p className="text-gray-600">
                  Engage with like-minded travelers, exchange tips, and learn about different cultures.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="rounded-2xl bg-gradient-to-r from-teal-900 to-teal-700 p-8 lg:p-12 text-white">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="mb-6 lg:mb-0">
                <h2 className="text-2xl lg:text-3xl font-bold mb-4">Ready to start your journey?</h2>
                <p className="text-teal-100 max-w-lg">
                  Join thousands of travelers sharing their experiences and finding inspiration for their next adventure.
                </p>
              </div>

              <Link
                to={isAuthenticated ? "/create" : "/register"}
                className="bg-white text-teal-800 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap"
              >
                {isAuthenticated ? "Create Your First Post" : "Sign Up — It's Free"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
