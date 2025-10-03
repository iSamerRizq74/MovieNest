import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import moviesData from '../data/movies';

export default function Home() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [filteredMovies, setFilteredMovies] = useState([]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const filtered = query
        ? moviesData.filter((movie) =>
            movie.title.toLowerCase().includes(query.toLowerCase())
          )
        : moviesData;
      setFilteredMovies(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  if (isLoading) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  // Use all filtered movies
  const featuredMovies = filteredMovies;

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3 text-gradient">MovieNest</h1>
        <p className="lead text-muted mb-0">Discover and explore your next favorite film</p>
        
        <div className="search-container mb-5">
          <div className="input-group mx-auto" style={{ maxWidth: '600px' }}>
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control search-input border-start-0 ps-0"
              placeholder="Search for movies..."
              value={query}
              onChange={(e) => {
                setIsLoading(true);
                setQuery(e.target.value);
              }}
              style={{ borderLeft: 'none' }}
            />
            {query && (
              <button 
                className="btn btn-link text-muted"
                onClick={() => {
                  setQuery('');
                  setIsLoading(true);
                }}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredMovies.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-3">
            <i className="bi bi-film display-1 text-muted"></i>
          </div>
          <h4>No movies found</h4>
          <p className="text-muted">
            {query 
              ? `No results for "${query}". Try a different search term.`
              : 'No movies available at the moment.'}
          </p>
          {query && (
            <button 
              className="btn btn-primary mt-2"
              onClick={() => setQuery('')}
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="h4 mb-0">Featured Movies</h2>
            <Link to="/movies" className="btn btn-outline-primary btn-sm">
              View All <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        
          <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-4">
            {filteredMovies.map((movie) => (
              <div key={movie.id} className="col">
                <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                  <div className="position-relative">
                    <Link to={`/movie/${movie.id}`} className="text-decoration-none">
                      <img 
                        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} 
                        className="card-img-top" 
                        alt={movie.title}
                        style={{ 
                          height: '280px',
                          objectFit: 'cover',
                          width: '100%'
                        }}
                      />
                    </Link>
                    <span className="position-absolute top-0 end-0 m-2 badge bg-warning text-dark">
                      ⭐ {movie.vote_average}
                    </span>
                  </div>
                  <div className="card-body p-3">
                    <h6 className="card-title mb-1">
                      <Link to={`/movie/${movie.id}`} className="text-decoration-none text-dark">
                        {movie.title}
                      </Link>
                    </h6>
                    <p className="card-text text-muted small mb-2">
                      {new Date(movie.release_date).getFullYear()} • {movie.genres?.[0] || 'Movie'}
                    </p>
                    <Link 
                      to={`/movie/${movie.id}`} 
                      className="btn btn-sm btn-outline-primary"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
