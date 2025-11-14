import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent } from './ui/card';
import type { Movie } from '../services/movieService';

interface MovieCardProps {
  movie: Movie;
  onFavoriteToggle: (movieId: string, e: React.MouseEvent) => void;
  onClick?: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onFavoriteToggle, onClick }) => {
  const { user, isFavorite } = useAuth();

  return (
    <Card
      className="overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-w-2 aspect-h-3">
        <img
          src={movie.poster !== 'N/A' ? movie.poster : '/placeholder-movie.jpg'}
          alt={movie.title}
          className="w-full h-80 object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardContent>
        <h3 className="font-semibold text-lg mb-2 truncate">
          {movie.title}
        </h3>
        <p className="text-muted-foreground mb-3">{movie.year}</p>
        {user && (
          <button
            onClick={(e) => onFavoriteToggle(movie.id, e)}
            className="!bg-red-600 !text-white hover:!bg-red-700 active:!bg-red-800 w-full py-2 px-4 rounded-lg font-medium transition-colors"
          >
            {isFavorite(movie.id) ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        )}
        {!user && (
          <p className="text-muted-foreground text-sm">Login to add favorites</p>
        )}
      </CardContent>
    </Card>
  );
};
