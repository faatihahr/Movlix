import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMoviesByIds } from '../services/movieService';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Movie } from '../services/movieService';

const Profile: React.FC = () => {
  const { user, removeFavorite, isFavorite } = useAuth();
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavoriteMovies = async () => {
      if (user && user.favorites.length > 0) {
        setLoading(true);
        setError('');
        try {
          const movies = await getMoviesByIds(user.favorites);
          setFavoriteMovies(movies);
        } catch (err) {
          setError('Failed to fetch favorite movies.');
          console.error('Error fetching favorite movies:', err);
        } finally {
          setLoading(false);
        }
      } else {
        setFavoriteMovies([]);
        setLoading(false);
      }
    };

    fetchFavoriteMovies();
  }, [user?.favorites]);

  const handleRemoveFavorite = (movieId: string) => {
    removeFavorite(movieId);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Access Denied</h2>
          <p className="text-muted-foreground mb-4">Please log in to view your profile.</p>
          <Link to="/login" className="text-primary hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-foreground">Movie Cinema</h1>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link to="/" className="text-primary hover:underline">
                Browse Movies
              </Link>
              <Link to="/logout" className="text-destructive hover:underline">
                Logout
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* User Info */}
          <div className="bg-card rounded-lg shadow-md p-6 mb-8 border">
            <h2 className="text-3xl font-bold text-card-foreground mb-4">My Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-1">Username</label>
                <p className="text-lg text-foreground">{user.username}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-1">Email</label>
                <p className="text-lg text-foreground">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Favorite Movies */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              My Favorite Movies ({user?.favorites.length || 0})
            </h3>

            {loading && <p className="text-center text-muted-foreground">Loading favorite movies...</p>}
            {error && <p className="text-center text-destructive">{error}</p>}

            {!loading && !error && favoriteMovies.length === 0 ? (
              <div className="bg-card rounded-lg shadow-md p-12 text-center border">
                <h4 className="text-xl font-semibold text-muted-foreground mb-4">No Favorite Movies Yet</h4>
                <p className="text-muted-foreground mb-6">Start building your collection by adding movies to your favorites.</p>
                <Link
                  to="/"
                  className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Browse Movies
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteMovies.map((movie) => (
                  <div key={movie.id} className="bg-card rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border">
                    <div className="aspect-w-2 aspect-h-3">
                      <img
                        src={movie.poster !== 'N/A' ? movie.poster : '/placeholder-movie.jpg'}
                        alt={movie.title}
                        className="w-full h-80 object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg text-card-foreground mb-2 truncate">
                        {movie.title}
                      </h3>
                      <p className="text-muted-foreground mb-3">{movie.year}</p>
                      <button
                        onClick={() => handleRemoveFavorite(movie.id)}
                        className="!bg-red-600 !text-white hover:!bg-red-700 active:!bg-red-800 w-full py-2 px-4 rounded-lg font-medium transition-colors"
                      >
                        Remove from Favorites
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
