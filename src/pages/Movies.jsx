import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import moviesData from '../data/movies';

export default function Movies() {
  const [isLoading, setIsLoading] = useState(true);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setMovies(moviesData);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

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

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3 text-gradient">All Movies</h1>
        <p className="lead text-muted mb-0">Browse our collection of films</p>
      </div>

      <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-4">
        {movies.map((movie) => (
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
                <h5 className="card-title mb-1">
                  <Link to={`/movie/${movie.id}`} className="text-decoration-none text-dark">
                    {movie.title}
                  </Link>
                </h5>
                <p className="card-text text-muted small mb-2">
                  {new Date(movie.release_date).getFullYear()} • {movie.genres?.[0] || 'Movie'}
                </p>
                <Link 
                  to={`/movie/${movie.id}`} 
                  className="btn btn-sm btn-outline-primary w-100"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
