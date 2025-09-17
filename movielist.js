import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
    <div>
      <h1>Movies</h1>
      <div className="grid">
        {movies.map(m => (
          <Link key={m.id} to={`/movie/${m.id}`} className="card">
            <h3>{m.title}</h3>
            <p>{m.tagline}</p>
            <p>⭐ {m.vote_average} / 10</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
