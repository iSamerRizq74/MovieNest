import { useState } from 'react';
import { Link } from 'react-router-dom';
import initialMovies from '../data/movies';

export default function AdminPanel() {
  const [movies, setMovies] = useState(initialMovies);
  const [editId, setEditId] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  const deleteMovie = (id) => {
    const updated = movies.filter((movie) => movie.id !== id);
    setMovies(updated);
  };

  const startEditing = (movie) => {
    setEditId(movie.id);
    setNewTitle(movie.title);
  };

  const saveEdit = (id) => {
    const updated = movies.map((movie) =>
      movie.id === id ? { ...movie, title: newTitle } : movie
    );
    setMovies(updated);
    setEditId(null);
    setNewTitle('');
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🎬 Movie Manager</h2>
        <Link to="/add" className="btn btn-success">➕ Add New Movie</Link>
      </div>

      <div className="row">
        {movies.map((movie) => (
          <div key={movie.id} className="col-6 col-sm-4 col-md-3 col-lg-2
            mb-4 d-flex justify-content-center">
            <div
              className="card h-100 shadow-sm position-relative"
              style={{ height: '420px'
               }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
                style={{ height: '260px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column align-items-center justify-content-between">
                {editId === movie.id ? (
                  <>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="form-control form-control-sm mb-2"
                    />
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => saveEdit(movie.id)}
                      >
                         Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditId(null)}
                      >
                         Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h6 className="text-center mb-3">{movie.title}</h6>
                    <div className="d-flex gap-2">
                      <button
                        onClick={() => startEditing(movie)}
                        className="btn btn-warning btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteMovie(movie.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
              <span
                className="badge bg-primary position-absolute"
                style={{
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '0.8rem'
                }}
              >
                ⭐ {movie.vote_average}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
