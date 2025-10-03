import { useState } from 'react';

export default function AddMovie() {
  const [form, setForm] = useState({
    title: '',
    poster_path: '',
    overview: '',
    release_date: '',
    vote_average: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`New movie added: ${form.title}`);
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">➕ Add Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title *</label>
          <input
            name="title"
            className="form-control"
            placeholder="Title"
            onChange={handleChange}
            required
            value={form.title}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Poster Path *</label>
          <input
            name="poster_path"
            className="form-control"
            placeholder="/poster_path.jpg"
            onChange={handleChange}
            required
            value={form.poster_path}
          />
          <div className="form-text">
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Release Date</label>
          <input
            type="date"
            name="release_date"
            className="form-control"
            onChange={handleChange}
            value={form.release_date}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Rating</label>
          <input
            type="number"
            name="vote_average"
            step="0.1"
            min="0"
            max="10"
            className="form-control"
            placeholder="0 - 10"
            onChange={handleChange}
            value={form.vote_average}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Overview</label>
          <textarea
            name="overview"
            className="form-control"
            placeholder="Overview"
            onChange={handleChange}
            value={form.overview}
            rows={4}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100 my-3">
          Add Movie
        </button>
      </form>
    </div>
  );
}
