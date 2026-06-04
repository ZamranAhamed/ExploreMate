import { create } from 'zustand';

export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  interests?: string[];
  location?: string;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

// For the purpose of this demo, we're using mock authentication
const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  
  login: async (email, password) => {
    // This would be an API call in a real application
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login - in real app, this would validate credentials with backend
      if (email && password) {
        set({
          isAuthenticated: true,
          user: {
            id: 'usr_123456',
            name: 'Jamie Smith',
            username: 'traveljunkie',
            email: email,
            bio: 'Passionate traveler seeking new experiences and cultures.',
            interests: ['Photography', 'Hiking', 'Cuisine', 'Architecture'],
            location: 'San Francisco, CA'
          }
        });
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  
  register: async (name, email, password) => {
    // This would be an API call in a real application
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful registration
      if (name && email && password) {
        set({
          isAuthenticated: true,
          user: {
            id: 'usr_' + Math.random().toString(36).substr(2, 9),
            name: name,
            username: email.split('@')[0],
            email: email,
          }
        });
      } else {
        throw new Error('Invalid registration data');
      }
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },
  
  logout: () => {
    set({
      isAuthenticated: false,
      user: null
    });
  }
}));

export default useAuthStore;