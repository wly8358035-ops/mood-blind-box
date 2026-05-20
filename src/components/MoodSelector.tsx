import { Mood } from '../types';

interface MoodSelectorProps {
  moods: Mood[];
  selectedMood: Mood | null;
  onSelect: (mood: Mood) => void;
}

function MoodSelector({ moods, selectedMood, onSelect }: MoodSelectorProps) {
  return (
    <div className="mood-selector">
      <h2 className="mood-title">你今天的心情是…？</h2>
      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.emoji}
            className={`mood-btn ${selectedMood?.emoji === mood.emoji ? 'selected' : ''}`}
            onClick={() => onSelect(mood)}
            style={{
              '--mood-color': mood.color,
            } as React.CSSProperties}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-label">{mood.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;