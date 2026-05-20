import { useState } from 'react';
import { Meal } from '../types';

interface MealCardProps {
  meal: Meal;
  showActions?: boolean;
  onDelete?: () => void;
  showMood?: boolean;
}

function MealCard({ meal, showActions = false, onDelete, showMood = false }: MealCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('moodBlindBox_favorites') || '[]');
    const isAlreadyFavorite = favorites.some((f: Meal) => f.id === meal.id);

    if (isAlreadyFavorite) {
      const updated = favorites.filter((f: Meal) => f.id !== meal.id);
      localStorage.setItem('moodBlindBox_favorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favorites.push(meal);
      localStorage.setItem('moodBlindBox_favorites', JSON.stringify(favorites));
      setIsFavorite(true);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  return (
    <div className="meal-card">
      {showToast && <div className="toast">已添加到收藏 ❤️</div>}
      <div className="meal-header">
        <span className="meal-emoji">{meal.emoji}</span>
        <div className="meal-info">
          <h3 className="meal-name">{meal.name}</h3>
          {showMood && <span className="meal-mood-tag">{meal.moods[0]}</span>}
        </div>
        {showActions && (
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavorite}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
        {onDelete && (
          <button className="delete-btn" onClick={onDelete}>
            🗑️
          </button>
        )}
      </div>
      <p className="meal-tagline">{meal.tagline}</p>
    </div>
  );
}

export default MealCard;