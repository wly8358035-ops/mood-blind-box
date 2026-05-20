import { useState } from 'react';
import { Mood, Meal } from '../types';
import { moods } from '../data/meals';
import MoodSelector from '../components/MoodSelector';
import BlindBox from '../components/BlindBox';

function HomePage() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [, setCurrentMeal] = useState<Meal | null>(null);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    setCurrentMeal(null);
  };

  const handleBack = () => {
    setSelectedMood(null);
    setCurrentMeal(null);
  };

  const handleResult = (meal: Meal) => {
    setCurrentMeal(meal);
  };

  return (
    <div className="home-page">
      <header className="header">
        <h1 className="logo">🍱 心情盲盒</h1>
        <p className="subtitle">摇一摇，让心情替你决定</p>
      </header>

      {!selectedMood ? (
        <MoodSelector
          moods={moods}
          selectedMood={selectedMood}
          onSelect={handleMoodSelect}
        />
      ) : (
        <BlindBox
          mood={selectedMood}
          onResult={handleResult}
          onBack={handleBack}
        />
      )}

      <div className="decorations">
        <span className="deco deco-1">⭐</span>
        <span className="deco deco-2">✨</span>
        <span className="deco deco-3">🌟</span>
        <span className="deco deco-4">💫</span>
      </div>
    </div>
  );
}

export default HomePage;