import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

interface MovieDetailReviewsProps {
  movieId: string;
}

// Mock reviews data based on movie ID
const getMockReviews = (movieId: string): Review[] => {
  const mockReviewsData: Record<string, Review[]> = {
    'tt0111161': [ // The Shawshank Redemption
      {
        id: '1',
        user: 'MovieLover95',
        rating: 5,
        comment: 'Absolutely incredible story and performances. Tim Robbins and Morgan Freeman are brilliant.',
        date: '2023-05-15'
      },
      {
        id: '2',
        user: 'CinemaFan',
        rating: 5,
        comment: 'One of the greatest films ever made. Hope, friendship, and redemption beautifully portrayed.',
        date: '2023-03-22'
      }
    ],
    'tt0068646': [ // The Godfather
      {
        id: '1',
        user: 'ClassicFilmBuff',
        rating: 5,
        comment: 'Masterpiece! Marlon Brando\'s performance is iconic.',
        date: '2023-07-10'
      }
    ],
    // Default reviews for other movies
    default: [
      {
        id: '1',
        user: 'FilmCritic',
        rating: 4,
        comment: 'A compelling cinematic experience with strong performances.',
        date: '2023-06-01'
      },
      {
        id: '2',
        user: 'CasualViewer',
        rating: 4,
        comment: 'Enjoyed the story and characters. Highly recommended!',
        date: '2023-04-18'
      }
    ]
  };

  return mockReviewsData[movieId] || mockReviewsData.default;
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const MovieDetailReviews: React.FC<MovieDetailReviewsProps> = ({ movieId }) => {
  const reviews = getMockReviews(movieId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reviews ({reviews.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {reviews.length === 0 ? (
          <p className="text-muted-foreground">No reviews yet.</p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm">{review.user}</span>
                    <StarRating rating={review.rating} />
                  </div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MovieDetailReviews;
