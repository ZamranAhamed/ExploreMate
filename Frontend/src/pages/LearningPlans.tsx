import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Calendar, Clock, PlusCircle, Heart, MessageCircle, Share2, Users } from 'lucide-react';
import useAuthStore from '../stores/authStore';

type LearningPlan = {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  creator: {
    id: string;
    name: string;
    username: string;
    avatar: string;
  };
  createdAt: string;
  likes: number;
  comments: number;
  followers: number;
  liked?: boolean;
  followed?: boolean;
  image: string;
};

const LearningPlans: React.FC = () => {
  const [plans, setPlans] = useState<LearningPlan[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { isAuthenticated } = useAuthStore();

  const categories = ['all', 'Language', 'Culture', 'History', 'Cuisine', 'Art', 'Architecture'];

  useEffect(() => {
    // TODO: Replace with your backend endpoint
    fetch('/api/learning-plans')
      .then(res => res.json())
      .then(data => setPlans(data))
      .catch(err => console.error('Failed to fetch learning plans:', err));
  }, []);

  const filteredPlans = plans.filter(plan =>
    activeCategory === 'all' || plan.category === activeCategory
  );

  const toggleLike = (planId: string) => {
    if (!isAuthenticated) return;
    setPlans(plans.map(plan =>
      plan.id === planId
        ? { ...plan, liked: !plan.liked, likes: plan.liked ? plan.likes - 1 : plan.likes + 1 }
        : plan
    ));
  };

  const toggleFollow = (planId: string) => {
    if (!isAuthenticated) return;
    setPlans(plans.map(plan =>
      plan.id === planId
        ? { ...plan, followed: !plan.followed, followers: plan.followed ? plan.followers - 1 : plan.followers + 1 }
        : plan
    ));
  };
  
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Plans</h1>
          <p className="text-gray-600">
            Prepare for your travels with community-created learning resources
          </p>
        </div>
        
        {isAuthenticated && (
          <button className="mt-4 md:mt-0 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg font-medium flex items-center justify-center transition-colors">
            <PlusCircle className="h-5 w-5 mr-2" />
            Create Plan
          </button>
        )}
      </div>
      
      {/* Category filters */}
      <div className="flex overflow-x-auto hide-scrollbar pb-2 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 mr-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === category
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category === 'all' ? 'All Categories' : category}
          </button>
        ))}
      </div>
      
      {isAuthenticated ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPlans.map(plan => (
            <div 
              key={plan.id} 
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Plan image */}
              <div className="aspect-[5/3] relative">
                <img 
                  src={plan.image}
                  alt={plan.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-teal-800 flex items-center">
                  <BookOpen className="h-3 w-3 mr-1" />
                  {plan.category}
                </div>
              </div>
              
              <div className="p-6">
                {/* Creator info */}
                <div className="flex items-center mb-4">
                  <img 
                    src={plan.creator.avatar}
                    alt={plan.creator.name}
                    className="h-8 w-8 rounded-full object-cover mr-3"
                  />
                  <div>
                    <Link to={`/profile/${plan.creator.username}`} className="text-sm font-medium text-gray-900 hover:text-teal-600">
                      {plan.creator.name}
                    </Link>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(plan.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                {/* Plan title & description */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  <Link to={`/learning/${plan.id}`} className="hover:text-teal-600">
                    {plan.title}
                  </Link>
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {plan.description}
                </p>
                
                {/* Plan metadata */}
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Duration: {plan.duration}</span>
                  
                  <span className="mx-2">•</span>
                  
                  <Users className="h-4 w-4 mr-1" />
                  <span>{plan.followers} {plan.followers === 1 ? 'Follower' : 'Followers'}</span>
                </div>
                
                {/* Actions */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => toggleLike(plan.id)}
                      className={`flex items-center text-sm ${plan.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    >
                      <Heart className={`h-4 w-4 mr-1 ${plan.liked ? 'fill-red-500' : ''}`} />
                      {plan.likes}
                    </button>
                    
                    <Link to={`/learning/${plan.id}#comments`} className="flex items-center text-sm text-gray-500 hover:text-teal-600">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {plan.comments}
                    </Link>
                    
                    <button className="flex items-center text-sm text-gray-500 hover:text-teal-600">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => toggleFollow(plan.id)}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${
                      plan.followed
                        ? 'bg-teal-50 text-teal-700 border border-teal-200'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    {plan.followed ? 'Following' : 'Follow'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm">
          <div className="bg-gray-100 inline-flex p-4 rounded-full mb-4">
            <GraduationCap className="h-8 w-8 text-teal-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Sign In to Access Learning Plans</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Follow curated learning plans to prepare for your travels and improve your cultural understanding.
          </p>
          <div className="mt-6 flex justify-center space-x-4">
            <a href="/register" className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium">
              Sign Up
            </a>
            <a href="/login" className="px-6 py-2 border border-teal-600 text-teal-600 hover:bg-teal-50 rounded-lg font-medium">
              Sign In
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPlans;