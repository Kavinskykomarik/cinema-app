import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface Ctx {
  favorites: number[];
  toggle: (id: number) => void;
  clear: () => void;
}

const FavoritesContext = createContext<Ctx>(null!);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggle = (id: number) =>
    setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  const clear = () => setFavorites([]);

  return (
    <FavoritesContext.Provider value={{ favorites, toggle, clear }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);