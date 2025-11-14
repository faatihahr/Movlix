import { useState, useEffect } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  favorites: string[]; // movie ids
}

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Load auth data from localStorage on mount
  useEffect(() => {
    const loadAuthData = () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error loading auth data from localStorage:', error);
          // Clear invalid data
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
    };

    loadAuthData();
  }, []);

  // Save auth data to localStorage whenever user or token changes
  useEffect(() => {
    if (user && token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [user, token]);

  const login = async (email: string, password: string) => {
    // Mock login - simulate API call
    if (email === 'test@example.com' && password === 'password') {
      const mockToken = 'mocktoken123';
      const mockUser: User = {
        id: '1',
        username: 'testuser',
        email,
        favorites: JSON.parse(localStorage.getItem('favorites1') || '[]')
      };

      setToken(mockToken);
      setUser(mockUser);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (username: string, email: string, password: string) => {
    // Mock register - always succeed for demo
    const mockToken = 'mocktoken123';
    const mockUser: User = {
      id: username,
      username,
      email,
      favorites: []
    };

    setToken(mockToken);
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const addFavorite = (movieId: string) => {
    if (user) {
      const updatedUser = { ...user, favorites: [...user.favorites, movieId] };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const removeFavorite = (movieId: string) => {
    if (user) {
      const updatedUser = { ...user, favorites: user.favorites.filter(id => id !== movieId) };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const isFavorite = (movieId: string): boolean => {
    return user ? user.favorites.includes(movieId) : false;
  };

  return {
    user,
    token,
    isAuthenticated: !!user && !!token,
    login,
    register,
    logout,
    addFavorite,
    removeFavorite,
    isFavorite
  };
};
