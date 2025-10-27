import React, { useState, useEffect, useCallback } from 'react';
import { omdbService } from '../services/omdbService';
import MovieCard from '../components/MovieCard';

/**
 * Hand-crafted Home Page Component
 * Created by: Movie Explorer Team
 * October 2025
 */
const Home = () => {
  // State management for our movies
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('popular');
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies based on category or search query
  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (searchQuery) {
        data = await omdbService.searchMovies(searchQuery);
        setMovies(data.Search || []);
      } else {
        switch (category) {
          case 'popular':
            data = await omdbService.getPopularMovies();
            setMovies(data.Search || []);
            break;
          case 'now_playing':
            data = await omdbService.getNowPlayingMovies();
            setMovies(data.Search || []);
            break;
          case 'top_rated':
            data = await omdbService.getTopRatedMovies();
            setMovies(data.Search || []);
            break;
          default:
            data = await omdbService.getPopularMovies();
            setMovies(data.Search || []);
        }
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
      setError('Failed to load movies. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, category]);

  // Initial load
  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Handle search input change
  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMovies();
  };

  // Handle category change
  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setSearchQuery('');
  };

  // Handle movie click
  const handleMovieClick = async (movie) => {
    setLoading(true);
    try {
      // Get full movie details
      const fullMovie = await omdbService.getMovieById(movie.imdbID);
      setSelectedMovie(fullMovie);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <div className="container">
          <h1 className="hero-title">Discover Amazing Movies</h1>
          <p className="hero-subtitle">
            Search through thousands of movies and find your next favorite
          </p>
          
          {/* Search Form */}
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="search-input"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={handleSearchInputChange}
            />
            <button type="submit" className="btn btn-secondary">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="container">
        {/* Category Filters */}
        <div className="category-filters">
          <button
            className={`btn ${category === 'popular' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleCategoryChange('popular')}
          >
            Popular
          </button>
          <button
            className={`btn ${category === 'now_playing' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleCategoryChange('now_playing')}
          >
            Now Playing
          </button>
          <button
            className={`btn ${category === 'top_rated' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleCategoryChange('top_rated')}
          >
            Top Rated
          </button>
        </div>

        {/* Movies Grid */}
        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading amazing movies for you...</p>
          </div>
        ) : error ? (
          <div className="message">
            <p className="error-message">{error}</p>
          </div>
        ) : movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={() => handleMovieClick(movie)}
              />
            ))}
          </div>
        ) : (
          <div className="message">
            <p>No movies found. Try a different search.</p>
          </div>
        )}
      </div>

      {/* Movie Details Modal */}
      {showModal && selectedMovie && (
        <div className={`modal-backdrop ${showModal ? 'active' : ''}`} onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="row">
              <div className="col">
                <img 
                  src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'} 
                  alt={selectedMovie.Title} 
                  style={{ maxWidth: '100%', borderRadius: '8px' }}
                />
              </div>
              <div className="col">
                <h2>{selectedMovie.Title} <span>({selectedMovie.Year})</span></h2>
                <p><strong>Director:</strong> {selectedMovie.Director}</p>
                <p><strong>Cast:</strong> {selectedMovie.Actors}</p>
                <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
                <p><strong>Rating:</strong> {selectedMovie.imdbRating} / 10</p>
                <p><strong>Plot:</strong> {selectedMovie.Plot}</p>
                <p><strong>Awards:</strong> {selectedMovie.Awards}</p>
                {selectedMovie.BoxOffice && (
                  <p><strong>Box Office:</strong> {selectedMovie.BoxOffice}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
