import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useMovieDetail } from '../hooks/useMovieDetail';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/ThemeToggle';
import MovieDetailRating from '../components/MovieDetailRating';
import MovieDetailSynopsis from '../components/MovieDetailSynopsis';
import MovieDetailReviews from '../components/MovieDetailReviews';

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movie, loading, error } = useMovieDetail(id || '');
  const { user, addFavorite, removeFavorite, isFavorite } = useAuth();

  const handleFavoriteToggle = () => {
    if (!movie) return;
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie.id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading movie details...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive mb-4">Error</h1>
          <p className="text-muted-foreground mb-4">{error || 'Movie not found'}</p>
          <Link to="/" className="text-primary hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      {/* Navigation */}
      <nav className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-primary">Movie Cinema</h1>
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
              <Link to="/login" className="text-primary hover:underline">
                Login
              </Link>
              <Link to="/register" className="text-primary hover:underline">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
      <div className="max-w-6xl mx-auto mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-primary hover:underline flex items-center space-x-2"
        >
          ← Back to Movies
        </button>
      </div>
      <div className="max-w-6xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <img
              src={movie.poster !== 'N/A' ? movie.poster : '/placeholder-movie.jpg'}
              alt={movie.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{movie.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">{movie.year}</p>
              {user && (
                <button
                  onClick={handleFavoriteToggle}
                  className="!bg-red-600 !text-white hover:!bg-red-700 active:!bg-red-800 px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  {isFavorite(movie.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Movie Details */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <MovieDetailSynopsis
            plot={movie.plot}
            genre={movie.genre}
            director={movie.director}
            actors={movie.actors}
          />
          <MovieDetailRating ratings={movie.ratings} />
        </div>
        <div>
          <MovieDetailReviews movieId={movie.id} />
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
