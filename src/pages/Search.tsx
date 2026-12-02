import { useState } from 'react';
import { movies } from '../data/movies';
import { MovieCard } from '../components/MovieCard';

export const Search = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Все');

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(query.toLowerCase()) &&
    (genre === 'Все' || m.genre === genre)
  );

  return (
    <div style={{ padding:'48px 80px' }}>
      <h1 style={{ fontSize:28, marginBottom:32 }}>Поиск фильмов</h1>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="🔍 Введите название..."
        style={{
          width:'100%', maxWidth:800, height:56, background:'#1E1E1E',
          border:'1px solid #2A2A2A', borderRadius:12, padding:'0 20px',
          color:'#fff', fontSize:15, marginBottom:24
        }}
      />
      <div style={{ display:'flex', gap:16, marginBottom:32 }}>
        <select
          value={genre}
          onChange={e => setGenre(e.target.value)}
          style={{ height:48, padding:'0 20px', borderRadius:12, background:'#1E1E1E', color:'#fff', border:'1px solid #2A2A2A' }}
        >
          <option>Все</option>
          <option>Фантастика</option>
          <option>Боевик</option>
          <option>Драма</option>
          <option>Комедия</option>
        </select>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }}>
        {filtered.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
    </div>
  );
};