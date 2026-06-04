import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, MapPin, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { Post } from '../../types/post';

type PostCardProps = {
  post: Post;
};

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]">
      {/* Post Image */}
      <Link to={`/post/${post.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-teal-800 flex items-center">
          <MapPin className="h-3 w-3 mr-1" />
          {post.location}
        </div>
      </Link>
      
      {/* Post Content */}
      <div className="p-6">
        <div className="flex items-center mb-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-8 w-8 rounded-full object-cover mr-3" 
          />
          <div>
            <Link to={`/profile/${post.author.username}`} className="text-sm font-medium text-gray-900 hover:text-teal-600">
              {post.author.name}
            </Link>
            <div className="flex items-center text-xs text-gray-500">
              <Calendar className="h-3 w-3 mr-1" />
              {format(new Date(post.createdAt), 'MMM d, yyyy')}
            </div>
          </div>
        </div>
        
        <Link to={`/post/${post.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight hover:text-teal-600">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {post.content}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {post.tags.map((tag, index) => (
            <Link 
              key={index} 
              to={`/explore?tag=${tag}`}
              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-teal-50 hover:text-teal-700"
            >
              #{tag}
            </Link>
          ))}
        </div>
        
        {/* Post Actions */}
        <div className="flex items-center justify-between text-gray-500 pt-4 border-t border-gray-100">
          <button className="flex items-center text-sm hover:text-red-500 transition-colors">
            <Heart className={`h-4 w-4 mr-1 ${post.liked ? 'fill-red-500 text-red-500' : ''}`} />
            {post.likes}
          </button>
          <Link to={`/post/${post.id}#comments`} className="flex items-center text-sm hover:text-teal-600 transition-colors">
            <MessageCircle className="h-4 w-4 mr-1" />
            {post.comments.length}
          </Link>
          <button className="flex items-center text-sm hover:text-teal-600 transition-colors">
            <Share2 className="h-4 w-4 mr-1" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;