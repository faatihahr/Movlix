import axios from 'axios';

// OMDB API Configuration
const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = 'c60b069d';

// Simple in-memory cache for search results
const searchCache = new Map<string, { data: Movie[], timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Cache for individual movie details
const movieCache = new Map<string, { data: Movie, timestamp: number }>();

export interface Movie {
  id: string;
  title: string;
  year: string;
  poster: string;
  imdbID: string;
  plot?: string;
  ratings?: { Source: string; Value: string }[];
  genre?: string;
  director?: string;
  actors?: string;
}

export interface OMDBMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OMDBResponse {
  Search: OMDBMovie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

// Function to fetch popular movies from OMDB API (with caching)
export const fetchPopularMovies = async (searchTerm: string = 'movie', page: number = 1): Promise<Movie[]> => {
  const cacheKey = `search:${searchTerm}:${page}`;
  const now = Date.now();

  // Check cache first
  const cached = searchCache.get(cacheKey);
  if (cached && (now - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const response = await axios.get<OMDBResponse>(OMDB_BASE_URL, {
      params: {
        s: searchTerm,
        page,
        apikey: API_KEY,
        type: 'movie',
      },
      timeout: 5000, 
    });

    if (response.data.Response === 'True') {
      const movies = response.data.Search.map((movie) => ({
        id: movie.imdbID,
        title: movie.Title,
        year: movie.Year,
        poster: movie.Poster,
        imdbID: movie.imdbID,
      }));

      // Cache the result
      searchCache.set(cacheKey, { data: movies, timestamp: now });
      return movies;
    } else {
      throw new Error(response.data.Error || 'Failed to fetch movies');
    }
  } catch (error) {
    console.error('Error fetching movies:', error);
    // Return mock data as fallback if API fails
    return page === 1 ? getMockMovies() : [];
  }
};

// Function to search movies
export const searchMovies = async (query: string, page: number = 1): Promise<Movie[]> => {
  if (!query.trim()) {
    return fetchPopularMovies();
  }
  return fetchPopularMovies(query, page);
};

// Function to get movie details by ID (with caching)
export const getMovieById = async (id: string): Promise<Movie | null> => {
  const now = Date.now();

  // Check cache first
  const cached = movieCache.get(id);
  if (cached && (now - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        i: id,
        apikey: API_KEY,
        plot: 'full', // Get full plot
      },
      timeout: 5000, // 5 second timeout
    });

    if (response.data.Response === 'True') {
      const movie = {
        id: response.data.imdbID,
        title: response.data.Title,
        year: response.data.Year,
        poster: response.data.Poster,
        imdbID: response.data.imdbID,
        plot: response.data.Plot,
        ratings: response.data.Ratings,
        genre: response.data.Genre,
        director: response.data.Director,
        actors: response.data.Actors,
      };

      // Cache the result
      movieCache.set(id, { data: movie, timestamp: now });
      return movie;
    }
    return null;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Function to get multiple movies by IDs (limited concurrency to avoid rate limiting)
export const getMoviesByIds = async (ids: string[]): Promise<Movie[]> => {
  const results: Movie[] = [];
  const batchSize = 3; 
  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const batchPromises = batch.map(id => getMovieById(id));
    const batchResults = await Promise.all(batchPromises);

    // Filter out null results and add to results array
    batchResults.forEach(result => {
      if (result) results.push(result);
    });

    // Small delay between batches to be respectful to the API
    if (i + batchSize < ids.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  return results;
};

// Mock movies data as fallback
function getMockMovies(): Movie[] {
  return [
    {
      id: 'tt0111161',
      title: 'The Shawshank Redemption',
      year: '1994',
      poster: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
      imdbID: 'tt0111161',
      plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.3/10' }],
      genre: 'Drama',
      director: 'Frank Darabont',
      actors: 'Tim Robbins, Morgan Freeman, Bob Gunton'
    },
    {
      id: 'tt0068646',
      title: 'The Godfather',
      year: '1972',
      poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
      imdbID: 'tt0068646',
      plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.2/10' }],
      genre: 'Crime, Drama',
      director: 'Francis Ford Coppola',
      actors: 'Marlon Brando, Al Pacino, James Caan'
    },
    {
      id: 'tt0071562',
      title: 'The Godfather: Part II',
      year: '1974',
      poster: 'https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
      imdbID: 'tt0071562',
      plot: 'The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.0/10' }],
      genre: 'Crime, Drama',
      director: 'Francis Ford Coppola',
      actors: 'Al Pacino, Robert De Niro, Robert Duvall'
    },
    {
      id: 'tt0468569',
      title: 'The Dark Knight',
      year: '2008',
      poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0OF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
      imdbID: 'tt0468569',
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.0/10' }],
      genre: 'Action, Crime, Drama',
      director: 'Christopher Nolan',
      actors: 'Christian Bale, Heath Ledger, Aaron Eckhart'
    },
    {
      id: 'tt0050083',
      title: '12 Angry Men',
      year: '1957',
      poster: 'https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_SX300.jpg',
      imdbID: 'tt0050083',
      plot: 'A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.0/10' }],
      genre: 'Crime, Drama',
      director: 'Sidney Lumet',
      actors: 'Henry Fonda, Lee J. Cobb, Martin Balsam'
    },
    {
      id: 'tt0108052',
      title: 'Schindler\'s List',
      year: '1993',
      poster: 'https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3YzItYTk3NGQ0NjEwNjEzXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
      imdbID: 'tt0108052',
      plot: 'In German-occupied Poland during World War II, Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazi Germans.',
      ratings: [{ Source: 'Internet Movie Database', Value: '9.0/10' }],
      genre: 'Biography, Drama, History',
      director: 'Steven Spielberg',
      actors: 'Liam Neeson, Ralph Fiennes, Ben Kingsley'
    }
  ];
}
