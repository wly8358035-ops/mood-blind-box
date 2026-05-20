export type Mood = {
  emoji: string;
  label: string;
  color: string;
};

export type Meal = {
  id: string;
  name: string;
  emoji: string;
  moods: string[];
  tagline: string;
};