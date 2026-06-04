import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, Filter, MapPin, ChevronDown } from "lucide-react";
import PostCard from "../components/posts/PostCard";
import { Post } from "../types/post";

const Explore: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("trending");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [posts, setPosts] = useState<Post[]>([]);
  const [showSuggestId, setShowSuggestId] = useState<string | null>(null);
  const [suggestInput, setSuggestInput] = useState("");
  const [editSuggestId, setEditSuggestId] = useState<string | null>(null);

  const handleSuggestLocation = (id: string) => {
    setShowSuggestId(id);
    setEditSuggestId(null);
    setSuggestInput("");
  };

  const handleAddSuggestion = (id: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === id) {
          const currentLines = (post.suggestedLocation || "")
            .split("\n")
            .filter(Boolean);
          if (currentLines.length >= 5) return post;
          const newSuggestion = [...currentLines, suggestInput.trim()].join(
            "\n"
          );
          return { ...post, suggestedLocation: newSuggestion };
        }
        return post;
      })
    );
    setShowSuggestId(null);
    setSuggestInput("");
  };

  const handleEditSuggestion = (id: string) => {
    setEditSuggestId(id);
    const post = posts.find((p) => p.id === id);
    setSuggestInput(post?.suggestedLocation || "");
    setShowSuggestId(id);
  };

  const handleDeleteSuggestion = (id: string) => {
    if (confirm("Are you sure you want to delete the suggestion(s)?")) {
      setPosts((prev) =>
        prev.map((post) =>
          post.id === id ? { ...post, suggestedLocation: "" } : post
        )
      );
    }
  };

  const handleUpdateSuggestion = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, suggestedLocation: suggestInput.trim() }
          : post
      )
    );
    setShowSuggestId(null);
    setEditSuggestId(null);
  };

  // Use fakePosts for initial data
  useEffect(() => {
    setPosts(fakePosts);
  }, []);

  // Categories for filtering
  const categories = [
    "All",
    "Beach",
    "Mountains",
    "City",
    "Cultural",
    "Food",
    "Adventure",
  ];

  const fakePosts: Post[] = [
    {
      id: "1",
      title: "Street Food Tour in Bangkok",
      content: "Exploring Bangkok’s street food scene was unforgettable!",
      imageUrl: "/assets/food.jpg",
      tags: ["Food"],
      author: {
        id: "u1",
        name: "Morgan Lee",
        username: "morganlee",
        avatar: "/assets/avatar1.jpg",
      },
      createdAt: "2024-05-10",
      experience: "",
      location: "Bangkok, Thailand",
      likes: 123,
      comments: [],
    },
    {
      id: "2",
      title: "Exploring the Hidden Beaches of Bali",
      content: "Discovered some incredible hidden beaches in Bali.",
      imageUrl: "/assets/beach.jpg",
      tags: ["Beach"],
      author: {
        id: "u2",
        name: "Jamie Smith",
        username: "jamiesmith",
        avatar: "/assets/avatar2.jpg",
      },
      createdAt: "2024-05-15",
      experience: "",
      location: "Bali, Indonesia",
      likes: 98,
      comments: [],
    },
    {
      id: "3",
      title: "Hiking the Inca Trail to Machu Picchu",
      content: "The four-day trek was challenging but worth it.",
      imageUrl: "/assets/hiking.jpg",
      tags: ["Hiking"],
      author: {
        id: "u3",
        name: "Jordan Taylor",
        username: "jordant",
        avatar: "/assets/avatar3.jpg",
      },
      createdAt: "2024-04-28",
      experience: "",
      location: "Peru",
      likes: 150,
      comments: [],
    },
    {
      id: "4",
      title: "Luxury Stay in the Swiss Alps",
      content: "A peaceful luxury escape surrounded by snow-capped peaks.",
      imageUrl: "/assets/swiss.jpg",
      tags: ["Luxury"],
      author: {
        id: "u4",
        name: "Emily Davis",
        username: "emilyd",
        avatar: "/assets/avatar4.jpg",
      },
      createdAt: "2024-03-12",
      experience: "",
      location: "Zermatt, Switzerland",
      likes: 84,
      comments: [],
    },
    {
      id: "5",
      title: "Road Trip Across the US West Coast",
      content: "A memorable drive through deserts, coasts, and forests.",
      imageUrl: "/assets/roadtrip.jpg",
      tags: ["Road Trips"],
      author: {
        id: "u5",
        name: "Lucas Miller",
        username: "lucasm",
        avatar: "/assets/avatar5.jpg",
      },
      createdAt: "2024-02-18",
      experience: "",
      location: "California, USA",
      likes: 172,
      comments: [],
    },
    {
      id: "6",
      title: "Cultural Immersion in Kyoto",
      content: "Engaged in traditional tea ceremonies and visited temples.",
      imageUrl: "/assets/kyoto.jpg",
      tags: ["Cultural"],
      author: {
        id: "u6",
        name: "Sakura Tanaka",
        username: "sakura",
        avatar: "/assets/avatar6.jpg",
      },
      createdAt: "2024-01-05",
      experience: "",
      location: "Kyoto, Japan",
      likes: 135,
      comments: [],
    },
  ];

  // Filter posts based on search and category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      searchTerm === "" ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || post.tags.includes(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  // Sort posts based on active filter
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (activeFilter === "trending") {
      return (b.likes ?? 0) - (a.likes ?? 0);
    } else if (activeFilter === "recent") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else if (activeFilter === "popular") {
      return (b.comments?.length ?? 0) - (a.comments?.length ?? 0);
    }
    return 0;
  });

  return (
    <div className="min-h-screen">
      {/* Hero header */}
      <div className="relative bg-teal-900 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750')",
          }}
        ></div>
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Amazing Destinations
          </h1>
          <p className="text-teal-100 text-lg max-w-2xl">
            Discover travel stories, tips, and adventures from our global
            community of explorers.
          </p>

          {/* Search form */}
          <div className="mt-8 max-w-2xl">
            <div className="flex bg-white rounded-lg shadow-md overflow-hidden">
              <div className="flex-grow flex items-center">
                <Search className="ml-4 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search destinations, activities, or tags..."
                  className="w-full px-4 py-3 text-gray-800 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-12">
        {/* Filter toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-teal-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center text-gray-600">
              <Filter className="h-4 w-4 mr-2" />
              <span className="text-sm">Sort by:</span>
            </div>
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="border-0 bg-gray-100 text-gray-700 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="trending">Trending</option>
              <option value="recent">Most Recent</option>
              <option value="popular">Most Commented</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {sortedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPosts.map((post) => (
              <div
                key={post.id}
                className="rounded overflow-hidden shadow bg-white p-4 flex flex-col"
              >
                <PostCard post={post} />

                {/* Suggest Location Section */}
                {post.suggestedLocation && (
                  <div className="mt-3">
                    <p className="font-semibold">Suggested Locations:</p>
                    <ul className="list-disc list-inside text-sm text-gray-800">
                      {post.suggestedLocation.split("\n").map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {showSuggestId === post.id ? (
                  <div className="mt-2">
                    <textarea
                      className="w-full border p-2 rounded"
                      rows={3}
                      placeholder="Suggest a location..."
                      value={suggestInput}
                      onChange={(e) => setSuggestInput(e.target.value)}
                    />
                    <button
                      className="bg-teal-600 text-white px-3 py-1 mt-2 rounded"
                      onClick={() =>
                        editSuggestId
                          ? handleUpdateSuggestion(post.id)
                          : handleAddSuggestion(post.id)
                      }
                    >
                      {editSuggestId
                        ? "Update Suggestion"
                        : "+ Suggest Location"}
                    </button>
                  </div>
                ) : (
                  <>
                    {post.suggestedLocation && (
                      <div className="flex gap-3 mt-2">
                        <button
                          className="text-teal-600"
                          onClick={() => handleEditSuggestion(post.id)}
                        >
                          Edit
                        </button>
                        <button
                          className="text-red-600"
                          onClick={() => handleDeleteSuggestion(post.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                    {(post.suggestedLocation?.split("\n").filter(Boolean)
                      .length ?? 0) < 5 && (
                      <button
                        className="bg-teal-600 text-white px-3 py-1 mt-2 rounded inline-block"
                        onClick={() => handleSuggestLocation(post.id)}
                      >
                        + Suggest Location
                      </button>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gray-100 inline-flex p-4 rounded-full mb-4">
              <MapPin className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No results found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filter criteria to find more posts.
            </p>
          </div>
        )}

        {/* Load more */}
        {sortedPosts.length > 0 && (
          <div className="mt-12 text-center">
            <button className="inline-flex items-center justify-center px-6 py-3 border border-teal-600 text-teal-600 font-medium rounded-lg hover:bg-teal-50 transition-colors">
              Load More
              <ChevronDown className="ml-2 h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
