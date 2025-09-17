import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const release = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString()
    : "Unknown";
  const runtime = movie.runtime ? `${movie.runtime} minutes` : "Unknown";

  return (
    <div>
      <Link to="/">← Back</Link>
      <h1>{movie.title}</h1>
      <p>{movie.tagline}</p>
      <p>Release: {release}</p>
      <p>Runtime: {runtime}</p>
      <pre>{JSON.stringify(movie, null, 2)}</pre>
    </div>
  );
}
