import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface MovieDetailSynopsisProps {
  plot?: string;
  genre?: string;
  director?: string;
  actors?: string;
}

const MovieDetailSynopsis: React.FC<MovieDetailSynopsisProps> = ({
  plot,
  genre,
  director,
  actors
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Synopsis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {plot && (
          <div>
            <h4 className="font-semibold mb-2">Plot</h4>
            <p className="text-muted-foreground">{plot}</p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {genre && (
            <div>
              <h4 className="font-semibold mb-1">Genre</h4>
              <p className="text-sm text-muted-foreground">{genre}</p>
            </div>
          )}
          {director && (
            <div>
              <h4 className="font-semibold mb-1">Director</h4>
              <p className="text-sm text-muted-foreground">{director}</p>
            </div>
          )}
          {actors && (
            <div>
              <h4 className="font-semibold mb-1">Actors</h4>
              <p className="text-sm text-muted-foreground">{actors}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieDetailSynopsis;
