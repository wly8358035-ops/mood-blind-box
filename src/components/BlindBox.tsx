import { useState } from 'react';
import { Mood } from '../types';
import MealCard from './MealCard';
import { Meal } from '../types';
import { getRandomMeal } from '../data/meals';

interface BlindBoxProps {
  mood: Mood;
  onResult: (meal: Meal) => void;
  onBack: () => void;
}

function BlindBox({ mood, onResult, onBack }: BlindBoxProps) {
  const [isShaking, setIsShaking] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [currentMeal, setCurrentMeal] = useState<Meal | null>(null);

  const handleShake = () => {
    if (isShaking) return;

    setIsShaking(true);
    setShowResult(false);

    setTimeout(() => {
      setIsShaking(false);
      const meal = getRandomMeal(mood.emoji);
      setCurrentMeal(meal);
      setShowResult(true);
      onResult(meal);
    }, 1200);
  };

  const handleReRoll = () => {
    setShowResult(false);
    handleShake();
  };

  return (
    <div className="blindbox-container">
      <div className="mood-indicator">
        <span className="mood-badge">{mood.emoji}</span>
        <span className="mood-text">心情：{mood.label}</span>
      </div>

      <div className={`blindbox ${isShaking ? 'shaking' : ''}`} onClick={handleShake}>
        <div className="blindbox-lid">
          <div className="blindbox-star">✨</div>
        </div>
        <div className="blindbox-body">
          <div className="blindbox-emoji">🎁</div>
          <p className="blindbox-hint">点击盲盒，摇出你的明日餐食！</p>
        </div>
        <div className="steam">
          <span>🍜</span>
          <span>🍚</span>
          <span>🍜</span>
        </div>
      </div>

      {showResult && currentMeal && (
        <div className="result-container">
          <MealCard meal={currentMeal} showActions />
          <div className="action-buttons">
            <button className="action-btn secondary" onClick={handleReRoll}>
              🔄 再摇一次
            </button>
            <button className="action-btn secondary" onClick={onBack}>
              😊 换种心情
            </button>
          </div>
        </div>
      )}

      {!showResult && (
        <button className="action-btn" onClick={onBack}>
          ← 返回选择心情
        </button>
      )}
    </div>
  );
}

export default BlindBox;