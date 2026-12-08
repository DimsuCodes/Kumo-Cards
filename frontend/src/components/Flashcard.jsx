import Kumo from './Kumo.jsx';

// A card that flips in 3D when you click it.
// The parent decides if it's flipped, so it can flip back when moving to the next card.
export default function Flashcard({ front, back, flipped, onFlip }) {
  return (
    <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={onFlip}>
      <div className="flashcard-inner">
        <div className="flashcard-face">
          <span className="badge status-New">Question</span>
          <p>{front}</p>
          <Kumo mood="learning" size={90} />
          <span className="muted">Tap to flip</span>
        </div>
        <div className="flashcard-face flashcard-back">
          <span className="badge status-Mastered">Answer</span>
          <p>{back}</p>
          <Kumo mood="correct" size={90} />
        </div>
      </div>
    </div>
  );
}
