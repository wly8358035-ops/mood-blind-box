import { useState, useEffect } from 'react';
import { Meal } from '../types';
import MealCard from '../components/MealCard';

function FavoritesPage() {
  const [favorites, setFavorites] = useState<Meal[]>([]);

  useEffect(() => {
    loadFavorites();
    const handleStorageChange = () => loadFavorites();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const loadFavorites = () => {
    const saved = localStorage.getItem('moodBlindBox_favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  };

  const handleDelete = (mealId: string) => {
    const updated = favorites.filter(m => m.id !== mealId);
    localStorage.setItem('moodBlindBox_favorites', JSON.stringify(updated));
    setFavorites(updated);
  };

  return (
    <div className="favorites-page">
      <header className="header">
        <h1 className="logo">❤️ 我的收藏</h1>
        <p className="subtitle">属于你的私人食单</p>
      </header>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🍽️</div>
          <h2>还没有收藏</h2>
          <p>去首页摇一摇，<br />把喜欢的餐食收入囊中吧～</p>
        </div>
      ) : (
        <div className="favorites-list">
          {favorites.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              showMood
              onDelete={() => handleDelete(meal.id)}
            />
          ))}
        </div>
      )}

      <div className="decorations">
        <span className="deco deco-1">🍜</span>
        <span className="deco deco-2">🍕</span>
        <span className="deco deco-3">🍣</span>
        <span className="deco deco-4">🍔</span>
      </div>
    </div>
  );
}

export default FavoritesPage;