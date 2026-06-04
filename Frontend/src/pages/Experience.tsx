import { useEffect, useState } from 'react';
import { Post } from '../types/post';
import { Link } from 'react-router-dom';

const categories = [
  'All', 'Adventure', 'Cultural', 'Food', 'Family', 'Wellness', 'Luxury', 'Road Trips'
];

const Experience = () => {
  const fakePosts: Post[] = [
 {
    id: '1',
    title: 'Street Food Tour in Bangkok',
    content: 'Exploring Bangkok’s street food scene was unforgettable!',
    imageUrl: '/assets/food.jpg',
    tags: ['Food'],
    author: {
      id: 'u1',
      name: 'Morgan Lee',
      username: 'morganlee',
      avatar: '/assets/avatar1.jpg',
    },
    createdAt: '2024-05-10',
    experience: '',
    location: 'Bangkok, Thailand',
    likes: 123,
    comments: [],
  },
  {
    id: '2',
    title: 'Exploring the Hidden Beaches of Bali',
    content: 'Discovered some incredible hidden beaches in Bali.',
    imageUrl: '/assets/beach.jpg',
    tags: ['Beach'],
    author: {
      id: 'u2',
      name: 'Jamie Smith',
      username: 'jamiesmith',
      avatar: '/assets/avatar2.jpg',
    },
    createdAt: '2024-05-15',
    experience: '',
    location: 'Bali, Indonesia',
    likes: 98,
    comments: [],
  },
  {
    id: '3',
    title: 'Hiking the Inca Trail to Machu Picchu',
    content: 'The four-day trek was challenging but worth it.',
    imageUrl: '/assets/hiking.jpg',
    tags: ['Hiking'],
    author: {
      id: 'u3',
      name: 'Jordan Taylor',
      username: 'jordant',
      avatar: '/assets/avatar3.jpg',
    },
    createdAt: '2024-04-28',
    experience: '',
    location: 'Peru',
    likes: 150,
    comments: [],
  },
  {
    id: '4',
    title: 'Luxury Stay in the Swiss Alps',
    content: 'A peaceful luxury escape surrounded by snow-capped peaks.',
    imageUrl: '/assets/swiss.jpg',
    tags: ['Luxury'],
    author: {
      id: 'u4',
      name: 'Emily Davis',
      username: 'emilyd',
      avatar: '/assets/avatar4.jpg',
    },
    createdAt: '2024-03-12',
    experience: '',
    location: 'Zermatt, Switzerland',
    likes: 84,
    comments: [],
  },
  {
    id: '5',
    title: 'Road Trip Across the US West Coast',
    content: 'A memorable drive through deserts, coasts, and forests.',
    imageUrl: '/assets/roadtrip.jpg',
    tags: ['Road Trips'],
    author: {
      id: 'u5',
      name: 'Lucas Miller',
      username: 'lucasm',
      avatar: '/assets/avatar5.jpg',
    },
    createdAt: '2024-02-18',
    experience: '',
    location: 'California, USA',
    likes: 172,
    comments: [],
  },
  {
    id: '6',
    title: 'Cultural Immersion in Kyoto',
    content: 'Engaged in traditional tea ceremonies and visited temples.',
    imageUrl: '/assets/kyoto.jpg',
    tags: ['Cultural'],
    author: {
      id: 'u6',
      name: 'Sakura Tanaka',
      username: 'sakura',
      avatar: '/assets/avatar6.jpg',
    },
    createdAt: '2024-01-05',
    experience: '',
    location: 'Kyoto, Japan',
    likes: 135,
    comments: [],
  }
  ];

  const [experiences, setExperiences] = useState<Post[]>(fakePosts);
  const [showFormId, setShowFormId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [experienceInput, setExperienceInput] = useState('');

  const filteredExperiences = selectedCategory === 'All'
    ? experiences
    : experiences.filter(exp =>
      exp.tags.some(tag => tag.toLowerCase() === selectedCategory.toLowerCase())
    );

  const handleAddExperience = (id: string) => {
    setExperiences(prev =>
      prev.map(exp => {
        if (exp.id === id) {
          const currentLines = exp.experience.split('\n').filter(Boolean);
          if (currentLines.length >= 5) return exp;
          const newExperience = [...currentLines, experienceInput.trim()].join('\n');
          return { ...exp, experience: newExperience };
        }
        return exp;
      })
    );
    setShowFormId(null);
    setExperienceInput('');
  };

  const handleEditExperience = (postId: string) => {
    setEditId(postId);
    const post = experiences.find(p => p.id === postId);
    setExperienceInput(post?.experience || '');
    setShowFormId(postId);
  };

  const handleDeleteExperience = (postId: string) => {
    if (confirm('Are Want to Delete Experience/s')) {
      setExperiences(prev =>
        prev.map(exp =>
          exp.id === postId ? { ...exp, experience: '' } : exp
        )
      );
    }
  };

  const handleUpdateExperience = (postId: string) => {
    setExperiences(prev =>
      prev.map(exp =>
        exp.id === postId ? { ...exp, experience: experienceInput.trim() } : exp
      )
    );
    setShowFormId(null);
    setEditId(null);
  };

  return (
    <div className="px-6 py-8">
      <p className="text-sm text-gray-500 mb-2">
        <Link to="/" className="text-teal-600 hover:underline">ExploreMate</Link> /{' '}
        <span className="text-gray-800">Experiences</span>
      </p>
      <h2 className="text-4xl font-bold mb-6">Experiences</h2>

      <div className="overflow-x-auto whitespace-nowrap border-b mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`inline-block px-4 py-2 mr-2 border-b-2 ${selectedCategory === cat ? 'border-black font-semibold' : 'border-transparent text-gray-600'
              }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperiences.map((exp) => (
          <div key={exp.id} className="rounded overflow-hidden shadow bg-white">
            <img src={exp.imageUrl} alt={exp.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <span className="text-xs bg-yellow-200 px-2 py-1 rounded-full text-gray-800 inline-block mb-2">
                {exp.tags[0]?.toUpperCase() || 'GENERAL'}
              </span>
              <h3 className="text-lg font-semibold">{exp.title}</h3>
              <p className="text-sm text-gray-600">{exp.content}</p>
              <p className="text-sm mt-1 text-gray-700">By {exp.author.name} · {exp.createdAt}</p>

              {exp.experience && (
                <div className="mt-3">
                  <p className="font-semibold">Experience:</p>
                  <ul className="list-disc list-inside text-sm text-gray-800">
                    {exp.experience.split('\n').map((expLine, index) => (
                      <li key={index}>{expLine}</li>
                    ))}
                  </ul>
                </div>
              )}

              {showFormId === exp.id ? (
                <div className="mt-2">
                  <textarea
                    className="w-full border p-2 rounded"
                    rows={3}
                    placeholder="Write your experience..."
                    value={experienceInput}
                    onChange={(e) => setExperienceInput(e.target.value)}
                  />
                  <button
                    className="bg-teal-600 text-white px-3 py-1 mt-2 rounded"
                    onClick={() => editId ? handleUpdateExperience(exp.id) : handleAddExperience(exp.id)}
                  >
                    {editId ? 'Update Experience' : '+ Add Experience'}
                  </button>
                </div>
              ) : (
                <>
                  {exp.experience && (
                    <div className="flex gap-3 mt-2">
                      <button
                        className="text-teal-600"
                        onClick={() => handleEditExperience(exp.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600"
                        onClick={() => handleDeleteExperience(exp.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                  {exp.experience.split('\n').filter(Boolean).length < 5 && (
                    <button
                      className="bg-teal-600 text-white px-3 py-1 mt-2 rounded"
                      onClick={() => setShowFormId(exp.id)}
                    >
                      + Add Experience
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
