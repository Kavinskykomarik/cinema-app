import { Link } from 'react-router-dom';

export const Header = () => (
  <header style={{
    display:'flex', justifyContent:'space-between', alignItems:'center',
    padding:'0 80px', height:72, background:'#1E1E1E',
    borderBottom:'1px solid #2A2A2A'
  }}>
    <Link to="/" style={{ color:'#E50914', fontSize:20, fontWeight:700, textDecoration:'none' }}>
      🎬 КИНОКАТАЛОГ
    </Link>
    <nav style={{ display:'flex', gap:32 }}>
      <Link to="/" style={{ color:'#fff', textDecoration:'none' }}>Главная</Link>
      <Link to="/search" style={{ color:'#fff', textDecoration:'none' }}>Поиск</Link>
      <Link to="/favorites" style={{ color:'#fff', textDecoration:'none' }}>❤ Избранное</Link>
      <Link to="/profile" style={{ color:'#fff', textDecoration:'none' }}>👤 Профиль</Link>
    </nav>
  </header>
);