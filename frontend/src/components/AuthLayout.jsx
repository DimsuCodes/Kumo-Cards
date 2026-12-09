import { useState } from 'react';
import { playBoop, playClick } from '../sounds';

// things Kumo says when you poke her
const kumoLines = ['Hi there! ☁️', "Let's study!", 'You got this! ✨', 'Hehe, that tickles!', 'Kumo believes in you!'];

// The notebook page used by Login and Register.
// title + subtitle go at the top, and the form goes inside (children).
export default function AuthLayout({ title, subtitle, children }) {
  // memory box: what Kumo is saying right now ('' = nothing)
  const [kumoSays, setKumoSays] = useState('');
  // memory box: how many times she was poked (so she jumps EVERY click)
  const [pokes, setPokes] = useState(0);

  function pokeKumo() {
    playBoop();
    setPokes(pokes + 1);
    const random = kumoLines[Math.floor(Math.random() * kumoLines.length)];
    setKumoSays(random);
  }

  // any click inside the notebook: if it was on an input, button or link, go "tick"
  function handleTap(e) {
    if (e.target.closest('input, button, a')) playClick();
  }

  return (
    <div className="auth-page">
      {/* decorations (hidden on small screens) */}
      <img className="deco deco-cloud1" src="/kumo-ui/login/doodle-cloud-1.png" alt="" />
      <img className="deco deco-cloud2" src="/kumo-ui/login/doodle-cloud-2.png" alt="" />
      <img className="deco deco-heart" src="/kumo-ui/login/doodle-heart.png" alt="" />
      {/* the wrap holds the notebook + the friends sitting on its corners */}
      <div className="notebook-wrap">
      {/* click Kumo: she jumps, goes "boop!" and says something.
          a new key on every poke restarts the jump animation */}
      <button type="button" className="deco deco-kumo kumo-btn" onClick={pokeKumo} aria-label="Poke Kumo">
        {kumoSays && <span className="kumo-bubble" key={'b' + pokes}>{kumoSays}</span>}
        <img key={pokes} className={kumoSays ? 'kumo-jump' : 'float'} src="/kumo-ui/characters/kumo-wave-hat.png" alt="" />
      </button>
      <img className="deco deco-mug" src="/kumo-ui/login/mug.png" alt="" />

      <div className="notebook" onPointerDown={handleTap}>
        {/* drawn with CSS so it stays sharp: spiral rings, side tabs, washi tape */}
        <div className="rings" aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className="tabs" aria-hidden="true"><span /><span /><span /></div>
        <div className="tape" aria-hidden="true" />

        <div className="auth-logo">
          <img src="/kumo-ui/login/cloud-logo.png" alt="" /> Kumo Cards
        </div>
        <div className="auth-title">
          <img src="/kumo-ui/login/sparkle-left.png" alt="" />
          <h1>{title}</h1>
          <img src="/kumo-ui/login/sparkle-right.png" alt="" />
        </div>
        <p className="auth-sub">{subtitle}</p>
        {children}
      </div>
      </div>
    </div>
  );
}
