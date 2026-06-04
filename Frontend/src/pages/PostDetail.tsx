import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  Share2,
  MapPin,
  Calendar,
  Bookmark,
  CornerUpRight,
  MoreHorizontal,
  Send
} from 'lucide-react';
import { format } from 'date-fns';
import useAuthStore from '../stores/authStore';
import axios from 'axios';

interface Author {
  name: string;
  username: string;
  avatar: string;
}

interface Comment {
  author: Author;
  content: string;
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  imageUrl: string;
  location: string;
  content: string;
  tags: string[];
  author: Author;
  createdAt: string;
  comments: Comment[];
  likes: number;
  liked: boolean;
}

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [post, setPost] = useState<Post | null>(null);

  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    axios.get(`http://localhost:3031/api/posts/${id}`)
      .then(res => {
        setPost(res.data);
        setLikeCount(res.data.likes);
        setLiked(res.data.liked);
      })
      .catch(() => setPost(null));
  }, [id]);

  const handleLike = () => {
    if (!isAuthenticated || !post) return;
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !isAuthenticated || !post) return;
    setComment('');
  };

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Post Not Found</h2>
        <p className="text-gray-600 mb-8">The post you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-8 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img src={post.author.avatar} alt={post.author.name} className="h-10 w-10 rounded-full object-cover mr-3" />
              <div>
                <Link to={`/profile/${post.author.username}`} className="font-medium text-gray-900 hover:text-teal-600">
                  {post.author.name}
                </Link>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  {format(new Date(post.createdAt), 'MMMM d, yyyy')}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-500 hover:text-teal-600 rounded-full hover:bg-gray-100">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-teal-600 rounded-full hover:bg-gray-100">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-teal-600 rounded-full hover:bg-gray-100">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden mb-8">
          <img src={post.imageUrl} alt={post.title} className="w-full h-auto" />
        </div>

        <div className="mb-6 flex items-center text-gray-600">
          <MapPin className="h-5 w-5 mr-2 text-teal-600" />
          <span className="font-medium">{post.location}</span>
        </div>

        <div className="prose max-w-none mb-8">
          <p className="text-gray-700 leading-relaxed">{post.content}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {post.tags.map((tag, index) => (
            <Link key={index} to={`/explore?tag=${tag}`} className="text-sm px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-teal-50 hover:text-teal-700 transition-colors">
              #{tag}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between py-4 border-t border-b border-gray-200">
          <button onClick={handleLike} className={`flex items-center ${liked ? 'text-red-500' : 'text-gray-700'} hover:text-red-500 transition-colors`}>
            <Heart className={`h-5 w-5 mr-2 ${liked ? 'fill-red-500' : ''}`} />
            <span>{likeCount} {likeCount === 1 ? 'Like' : 'Likes'}</span>
          </button>
          <a href="#comments" className="flex items-center text-gray-700 hover:text-teal-600 transition-colors">
            <MessageCircle className="h-5 w-5 mr-2" />
            <span>{post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}</span>
          </a>
          <button className="flex items-center text-gray-700 hover:text-teal-600 transition-colors">
            <Share2 className="h-5 w-5 mr-2" />
            <span>Share</span>
          </button>
        </div>

        <div id="comments" className="mt-12">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Comments ({post.comments.length})</h3>
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <div className="flex items-start space-x-4">
                <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg" alt="Your Avatar" className="h-10 w-10 rounded-full object-cover" />
                <div className="flex-grow">
                  <textarea
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 resize-none min-h-[100px]"
                  ></textarea>
                  <div className="mt-2 flex justify-end">
                    <button type="submit" disabled={!comment.trim()} className="px-4 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center">
                      Post Comment
                      <Send className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-gray-50 rounded-lg p-4 mb-8 text-center">
              <p className="text-gray-600 mb-2">Sign in to leave a comment</p>
              <Link to="/login" className="text-teal-600 font-medium hover:text-teal-700">
                Log in now
              </Link>
            </div>
          )}

          <div className="space-y-6">
            {post.comments.map((comment, index) => (
              <div key={index} className="flex items-start space-x-4">
                <img src={comment.author.avatar} alt={comment.author.name} className="h-10 w-10 rounded-full object-cover" />
                <div className="flex-grow">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/profile/${comment.author.username}`} className="font-medium text-gray-900 hover:text-teal-600">
                          {comment.author.name}
                        </Link>
                        <p className="text-sm text-gray-500">
                          {format(new Date(comment.createdAt), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2 text-gray-700">{comment.content}</p>
                  </div>
                  <div className="mt-2 flex space-x-4 ml-2">
                    <button className="text-sm text-gray-500 hover:text-teal-600 flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      Like
                    </button>
                    <button className="text-sm text-gray-500 hover:text-teal-600 flex items-center">
                      <CornerUpRight className="h-4 w-4 mr-1" />
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
