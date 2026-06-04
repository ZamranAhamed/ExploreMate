import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import PostCard from '../components/posts/PostCard';
import useAuthStore from '../stores/authStore';
import { format } from 'date-fns';
import {
  MapPin, Calendar, Link as LinkIcon, Grid, Flag, Bookmark, Map
} from 'lucide-react';

const Profile: React.FC = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState<any>(null);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (username) {
      axios.get(`/api/users/${username}`).then(res => setProfile(res.data));
      axios.get(`/api/posts/user/${username}`).then(res => setPosts(res.data));
    }
  }, [username]);

  const isCurrentUserProfile = isAuthenticated && user?.username === username;

  if (!profile) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="pb-12">
      <div className="bg-cover h-64" style={{ backgroundImage: `url(${profile.coverPhoto})` }} />
      <div className="container mx-auto px-4 -mt-20">
        <div className="flex items-center space-x-6">
          <img src={profile.avatar} className="w-32 h-32 rounded-full border-4 border-white" />
          <div>
            <h1 className="text-2xl font-bold">{profile.name}</h1>
            <p className="text-gray-500">@{profile.username}</p>
            <p className="mt-2">{profile.bio}</p>
            <div className="flex space-x-4 text-sm mt-2 text-gray-600">
              <span><MapPin className="inline h-4 w-4" /> {profile.location}</span>
              <span><Calendar className="inline h-4 w-4" /> Joined {format(new Date(profile.joinedDate), 'MMMM yyyy')}</span>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="mt-6 border-b">
          <button onClick={() => setActiveTab('posts')} className={`px-4 py-2 ${activeTab === 'posts' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-600'}`}>Posts</button>
          <button onClick={() => setActiveTab('goals')} className="px-4 py-2 text-gray-600">Goals</button>
          <button onClick={() => setActiveTab('saved')} className="px-4 py-2 text-gray-600">Saved</button>
        </div>
        {/* Posts */}
        {activeTab === 'posts' && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.length > 0 ? posts.map((post: any) => (
              <PostCard key={post.id} post={post} />
            )) : <div>No posts yet.</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
