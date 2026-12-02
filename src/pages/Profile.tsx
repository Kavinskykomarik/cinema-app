import { useFavorites } from '../context/FavoritesContext';

export const Profile = () => {
  const { favorites, clear } = useFavorites();

  return (
    <div style={{ textAlign:'center', padding:'80px 0' }}>
      <div style={{
        width:120, height:120, borderRadius:'50%', background:'#2A2A2A',
        margin:'0 auto 24px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:48
      }}>👤</div>
      <h2 style={{ fontSize:28, marginBottom:8 }}>Мария Батурина</h2>
      <div style={{ color:'#B3B3B3', marginBottom:32 }}>РПО 23/3</div>
      <div style={{
        background:'#1E1E1E', borderRadius:12, padding:'24px 48px',
        display:'inline-block', marginBottom:32, fontSize:18
      }}>❤ В избранном: {favorites.length} фильмов</div>
      <br />
      <button
        onClick={clear}
        style={{
          background:'transparent', color:'#E50914', border:'2px solid #E50914',
          borderRadius:12, padding:'14px 32px', fontSize:15, fontWeight:600, cursor:'pointer'
        }}
      >Очистить избранное</button>
    </div>
  );
};