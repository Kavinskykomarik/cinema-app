import { useParams } from 'react-router-dom';
import { movies } from '../data/movies';
import { useFavorites } from '../context/FavoritesContext';

export const MoviePage = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === Number(id));
  const { favorites, toggle } = useFavorites();

  // Если фильм не найден
  if (!movie) return <div style={{ padding:80 }}>Фильм не найден</div>;

  const isFav = favorites.includes(movie.id);

  return (
    <div style={{ padding:'48px 80px', display:'flex', gap:48 }}>
      
      {/* КАРТИНКА ФИЛЬМА (заменили серый квадрат) */}
      <img 
        src={movie.poster} 
        alt={movie.title} 
        style={{ 
          width:320, 
          height:460, 
          objectFit:'cover', 
          borderRadius:12, 
          flexShrink:0 
        }} 
      />

      {/* ИНФОРМАЦИЯ О ФИЛЬМЕ */}
      <div>
        <h1 style={{ fontSize:36, marginBottom:12 }}>{movie.title}</h1>
        
        <div style={{ fontSize:16, color:'#B3B3B3', marginBottom:24 }}>
          {movie.year} • {movie.genre} • <span style={{ color:'#E50914', fontWeight:600 }}>⭐ {movie.rating}</span>
        </div>
        
        <p style={{ fontSize:15, lineHeight:1.6, color:'#ddd', marginBottom:32, maxWidth:600 }}>
          {movie.description}
        </p>
        
        {/* КНОПКА ИЗБРАННОГО */}
        <button
          onClick={() => toggle(movie.id)}
          style={{
            background:'#E50914', 
            color:'#fff', 
            border:'none', 
            borderRadius:12,
            padding:'18px 32px', 
            fontSize:16, 
            fontWeight:600, 
            cursor:'pointer'
          }}
        >
          {isFav ? '❤ В избранном' : '❤ Добавить в избранное'}
        </button>
      </div>

    </div>
  );
};