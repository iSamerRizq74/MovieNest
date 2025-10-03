import { useParams } from 'react-router-dom';
import movies from '../data/movies';

export default function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <div className="container mt-5"><h3>❌ Movie not found</h3></div>;

  return (
    <div className="container mt-5">
      <div className="row align-items-start">
        <div className="col-md-4 text-center mb-3">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            alt={movie.title}
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <p className="text-muted">{movie.overview}</p>
          <p><strong>📅 Release Date:</strong> {movie.release_date}</p>
          <p><strong>⭐ Rating:</strong> {movie.vote_average}</p>
        </div>
      </div>
    </div>
  );
}
