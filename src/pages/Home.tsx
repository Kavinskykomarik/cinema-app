import { MovieCard } from '../components/MovieCard';
import { movies } from '../data/movies';

export const Home = () => (
  <div style={{ padding:'48px 80px' }}>
    <h1 style={{ fontSize:28, marginBottom:32 }}>Популярные фильмы</h1>
    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }}>
      {movies.map(m => <MovieCard key={m.id} movie={m} />)}
    </div>
  </div>
);