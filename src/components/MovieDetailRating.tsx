import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface MovieDetailRatingProps {
  ratings?: { Source: string; Value: string }[];
}

const MovieDetailRating: React.FC<MovieDetailRatingProps> = ({ ratings }) => {
  if (!ratings || ratings.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ratings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {ratings.map((rating, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="font-medium">{rating.Source}</span>
              <span className="text-muted-foreground">{rating.Value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieDetailRating;
