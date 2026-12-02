import { movies } from '../data/movies';
import { MovieCard } from '../components/MovieCard';
import { useFavorites } from '../context/FavoritesContext';

export const Favorites = () => {
  const { favorites } = useFavorites();
  const list = movies.filter(m => favorites.includes(m.id));

  return (
    <div style={{ padding:'48px 80px' }}>
      <h1 style={{ fontSize:28, marginBottom:32 }}>Избранное ({list.length})</h1>
      {list.length === 0 ? (
        <p style={{ color:'#B3B3B3' }}>Пока пусто. Добавь фильмы ❤</p>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }}>
          {list.map(m => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}
    </div>
  );
};