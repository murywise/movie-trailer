/**
 * Hand-crafted service for accessing the Open Movie Database API
 * Created by: Movie Explorer Team
 * Date: October 2025
 */

// No fancy libraries, just vanilla fetch API
// Get your own API key from http://www.omdbapi.com/apikey.aspx

const API_KEY = "3e974fca"; // Free API key with limited requests
const BASE_URL = 'https://www.omdbapi.com/';

// Improved error handler for fetch
const handleErrors = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`API Error (${response.status}): ${errorText}`);
    throw new Error(`Error: ${response.status} - ${response.statusText}`);
  }
  return response.json();
};

// Helper function to build the URL with parameters
const buildUrl = (params) => {
  const queryString = Object.keys(params)
    .filter(key => params[key] !== undefined)
    .map(key => `${key}=${encodeURIComponent(params[key])}`)
    .join('&');
  
  return `${BASE_URL}?apikey=${API_KEY}&${queryString}`;
};

// Our movie service - hand-written with love
export const omdbService = {
  // Search movies by title
  searchMovies: async (query, page = 1) => {
    if (!query || query.trim() === '') {
      console.warn('Search query is empty');
      return { Search: [], totalResults: '0' };
    }
    
    try {
      const url = buildUrl({ 
        s: query,
        page: page,
        type: 'movie'
      });
      
      console.log('Searching movies with URL:', url);
      const response = await fetch(url);
      const data = await handleErrors(response);
      
      if (data.Response === 'False') {
        console.warn('API Error:', data.Error);
        return { Search: [], totalResults: '0' };
      }
      
      return data;
    } catch (err) {
      console.error('Search failed:', err.message);
      throw err;
    }
  },

  // Get movie by ID
  getMovieById: async (imdbId) => {
    if (!imdbId) {
      throw new Error('Movie ID is required');
    }
    
    try {
      const url = buildUrl({ i: imdbId, plot: 'full' });
      const response = await fetch(url);
      const data = await handleErrors(response);
      
      if (data.Response === 'False') {
        throw new Error(data.Error);
      }
      
      return data;
    } catch (error) {
      console.error(`Failed to get details for movie ${imdbId}:`, error);
      throw error;
    }
  },

  // Get movie by title (and optional year)
  getMovieByTitle: async (title, year) => {
    if (!title) {
      throw new Error('Title is required');
    }
    
    try {
      const url = buildUrl({ 
        t: title,
        y: year,
        plot: 'full'
      });
      
      const response = await fetch(url);
      const data = await handleErrors(response);
      
      if (data.Response === 'False') {
        throw new Error(data.Error);
      }
      
      return data;
    } catch (error) {
      console.error(`Failed to get movie by title ${title}:`, error);
      throw error;
    }
  },
  
  // Helper to get popular movies (not natively supported by OMDb)
  // Using a resilient approach that doesn't fail if one movie fails to load
  getPopularMovies: async () => {
    // These are just sample IDs of popular movies
    const popularMovieIds = [
      'tt0111161', // The Shawshank Redemption
      'tt0068646', // The Godfather
      'tt0071562', // The Godfather: Part II
      'tt0468569', // The Dark Knight
      'tt0050083', // 12 Angry Men
      'tt0108052', // Schindler's List
      'tt0167260', // The Lord of the Rings: The Return of the King
      'tt0110912', // Pulp Fiction
      'tt0060196', // The Good, the Bad and the Ugly
      'tt0109830', // Forrest Gump
    ];
    
    try {
      // Instead of using Promise.all which fails if any request fails,
      // use a more resilient approach
      const movies = [];
      for (const id of popularMovieIds) {
        try {
          const movie = await omdbService.getMovieById(id);
          movies.push(movie);
        } catch (err) {
          console.error(`Failed to fetch movie ${id}:`, err);
          // Continue with other movies
        }
      }
      
      if (movies.length === 0) {
        throw new Error('Could not fetch any popular movies');
      }
      
      return { 
        Search: movies.map(movie => ({
          ...movie,
          // Only modify the Poster field if needed
          Poster: movie.Poster !== 'N/A' ? movie.Poster : null
        })),
        totalResults: movies.length.toString()
      };
    } catch (error) {
      console.error('Failed to get popular movies:', error);
      throw error;
    }
  },
  
  // Helper to get top rated movies (also not natively supported by OMDb)
  getTopRatedMovies: async () => {
    // Another sample set of top-rated movie IDs
    const topRatedMovieIds = [
      'tt0111161', // The Shawshank Redemption
      'tt0068646', // The Godfather
      'tt0071562', // The Godfather: Part II
      'tt0468569', // The Dark Knight
      'tt0050083', // 12 Angry Men
      'tt0108052', // Schindler's List
      'tt0167260', // The Lord of the Rings: The Return of the King
      'tt0110912', // Pulp Fiction
      'tt0060196', // The Good, the Bad and the Ugly
      'tt0120737', // The Lord of the Rings: The Fellowship of the Ring
    ];
    
    try {
      // Instead of using Promise.all which fails if any request fails,
      // use a more resilient approach
      const movies = [];
      for (const id of topRatedMovieIds) {
        try {
          const movie = await omdbService.getMovieById(id);
          movies.push(movie);
        } catch (err) {
          console.error(`Failed to fetch movie ${id}:`, err);
          // Continue with other movies
        }
      }
      
      if (movies.length === 0) {
        throw new Error('Could not fetch any top rated movies');
      }
      
      return { 
        Search: movies.map(movie => ({
          ...movie,
          // Only modify the Poster field if needed
          Poster: movie.Poster !== 'N/A' ? movie.Poster : null
        })),
        totalResults: movies.length.toString()
      };
    } catch (error) {
      console.error('Failed to get top rated movies:', error);
      throw error;
    }
  },
  
  // Helper to get now playing movies (also not natively supported by OMDb)
  // This is just a simulation since OMDb doesn't provide this filter
  getNowPlayingMovies: async () => {
    // Sample IDs of relatively recent movies to simulate "now playing"
    const nowPlayingIds = [
      'tt15239678', // Dune: Part Two
      'tt9224104',  // Deadpool & Wolverine
      'tt3758542',  // Furiosa: A Mad Max Saga
      'tt1517268',  // Kung Fu Panda 4
      'tt1136617',  // The Strangers: Chapter 1
      'tt8589698',  // Challengers
      'tt15671028', // Civil War
      'tt14230458', // Godzilla x Kong: The New Empire
      'tt21454134', // Ghostbusters: Frozen Empire
      'tt22041854', // Kingdom of the Planet of the Apes
    ];
    
    try {
      // Instead of using Promise.all which fails if any request fails,
      // use a more resilient approach
      const movies = [];
      for (const id of nowPlayingIds) {
        try {
          const movie = await omdbService.getMovieById(id);
          movies.push(movie);
        } catch (err) {
          console.error(`Failed to fetch movie ${id}:`, err);
          // Continue with other movies
        }
      }
      
      if (movies.length === 0) {
        throw new Error('Could not fetch any now playing movies');
      }
      
      return { 
        Search: movies.map(movie => ({
          ...movie,
          // Only modify the Poster field if needed
          Poster: movie.Poster !== 'N/A' ? movie.Poster : null
        })),
        totalResults: movies.length.toString()
      };
    } catch (error) {
      console.error('Failed to get now playing movies:', error);
      throw error;
    }
  },
  
  // No predefined poster URL method as OMDb already provides full URLs
  getPosterUrl: (posterPath) => {
    return posterPath && posterPath !== 'N/A' ? posterPath : null;
  },
};

export default omdbService;
