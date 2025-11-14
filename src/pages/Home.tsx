import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { searchMovies } from '../services/movieService';
import { ThemeToggle } from '../components/ThemeToggle';
import SearchBar from '../components/SearchBar';
import { MovieCard } from '../components/MovieCard';
import { useDebounce } from '../hooks/useDebounce';
import type { Movie } from '../services/movieService';

const Home: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { user, addFavorite, removeFavorite, isFavorite } = useAuth();
  const navigate = useNavigate();
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Reset when search changes
  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
    setError('');
  }, [debouncedSearchTerm]);

  // Fetch movies when search or page changes
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const fetchedMovies = await searchMovies(debouncedSearchTerm, page);
        setMovies(prev => page === 1 ? fetchedMovies : [...prev, ...fetchedMovies]);
        if (fetchedMovies.length === 0 || fetchedMovies.length < 10) {
          setHasMore(false);
        }
      } catch (err) {
        setError('Failed to fetch movies. Please try again.');
        console.error('Error fetching movies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedSearchTerm, page]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
        hasMore &&
        !loading
      ) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loading]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFavoriteToggle = (movieId: string, e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (isFavorite(movieId)) {
      removeFavorite(movieId);
    } else {
      addFavorite(movieId);
    }
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12">
      {/* Navigation */}
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">Movlix</h1>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          {user ? (
            <>
              <Link to="/profile" className="text-primary hover:underline">
                Profile ({user.favorites.length} favorites)
              </Link>
              <Link to="/logout" className="text-destructive hover:underline">
                Logout
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-primary hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  setTimeout(() => navigate('/login'), 500);
                }}
              >
                Login
              </Link>
              <Link to="/register" className="text-primary hover:underline">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          isLoading={searchTerm !== debouncedSearchTerm || loading}
        />
      </div>

      {/* Movies Grid */}
      {loading && <p className="text-center text-muted-foreground">Loading movies...</p>}
      {error && <p className="text-center text-destructive">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onFavoriteToggle={handleFavoriteToggle}
            onClick={() => handleMovieClick(movie.id)}
          />
        ))}
      </div>

      {movies.length === 0 && !loading && (
        <p className="text-center text-muted-foreground mt-8">No movies found.</p>
      )}
    </div>
  );
};

export default Home;
