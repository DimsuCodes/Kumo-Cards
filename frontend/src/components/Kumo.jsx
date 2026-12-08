// Shows Kumo with a mood. Example: <Kumo mood="mastered" size={80} />
// All pictures live in public/kumo-ui/
const moods = {
  // card status
  new: 'faces/face-confused.png',
  learning: 'faces/face-reading.png',
  mastered: 'faces/face-happy.png',
  allMastered: 'faces/face-celebrate.png',
  correct: 'faces/face-excited.png',
  // app moments
  study: 'faces/face-laptop.png',
  writing: 'faces/face-writing.png',
  loading: 'faces/face-sleepy.png',
  empty: 'faces/face-surprised.png',
  love: 'faces/face-love.png',
  joy: 'faces/face-joy.png',
  // weather outfits (full body)
  front: 'characters/kumo-default.png',
  sun: 'characters/kumo-sunny.png',
  cloud: 'characters/kumo-cloudy.png',
  rain: 'characters/kumo-rainy.png',
  snow: 'characters/kumo-snowy.png',
  wind: 'characters/kumo-windy.png',
};

export default function Kumo({ mood = 'new', size = 80, className = '' }) {
  const file = moods[mood] || moods.front;
  return (
    <img
      src={`/kumo-ui/${file}`}
      alt={`Kumo (${mood})`}
      width={size}
      className={className}
    />
  );
}
