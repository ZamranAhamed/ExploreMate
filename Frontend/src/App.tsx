import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import Goals from './pages/Goals';
import LearningPlans from './pages/LearningPlans';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Experience from './pages/Experience';

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
        
        {/* Main app routes */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/explore" element={<MainLayout><Explore /></MainLayout>} />
        <Route path="/profile/:username" element={<MainLayout><Profile /></MainLayout>} />
        <Route path="/post/:id" element={<MainLayout><PostDetail /></MainLayout>} />
        <Route path="/create" element={<MainLayout><CreatePost /></MainLayout>} />
        <Route path="/goals" element={<MainLayout><Goals /></MainLayout>} />
        <Route path="/learning" element={<MainLayout><LearningPlans /></MainLayout>} />
        <Route path="/experience" element={<MainLayout><Experience /></MainLayout>} />
        
        {/* Catch-all route */}
        <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;