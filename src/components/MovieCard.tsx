import { Link } from 'react-router-dom';
import type { Movie } from '../types';
import { useFavorites } from '../context/FavoritesContext';

export const MovieCard = ({ movie }: { movie: Movie }) => {
  const { favorites, toggle } = useFavorites();
  const isFav = favorites.includes(movie.id);

  return (
    <div style={{
      background:'#1E1E1E', borderRadius:12, overflow:'hidden',
      position:'relative', display:'flex', flexDirection:'column'
    }}>
      <Link to={`/movie/${movie.id}`} style={{ textDecoration:'none', color:'#fff' }}>
        
        {/* ВМЕСТО СЕРОГО КВАДРАТА ТЕПЕРЬ КАРТИНКА */}
        <img 
          src={movie.poster} 
          alt={movie.title} 
          style={{ width:'100%', height:320, objectFit:'cover', display:'block', background:'#2A2A2A' }} 
        />
        
        <div style={{ padding:16 }}>
          <div style={{ fontSize:16, fontWeight:600, marginBottom:6 }}>{movie.title}</div>
          <div style={{ fontSize:14, color:'#B3B3B3' }}>{movie.year}</div>
        </div>
      </Link>
      
      <button
        onClick={() => toggle(movie.id)}
        style={{
          position:'absolute', top:8, right:8, width:36, height:36,
          borderRadius:'50%', border:'none', cursor:'pointer',
          background: isFav ? '#E50914' : 'rgba(0,0,0,.7)',
          color:'#fff', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center'
        }}
      >{isFav ? '❤' : '🤍'}</button>
    </div>
  );
};