import { Link } from 'react-router-dom';
import { LuCloud, LuLayers, LuPlay, LuChartColumn } from 'react-icons/lu';
import Kumo from '../components/Kumo.jsx';

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <span className="logo"><LuCloud /> Kumo Cards</span>
        <span className="spacer" />
        <a href="#features" className="hide-sm">Features</a>
        <Link to="/login" className="btn btn-secondary">Log in</Link>
        <Link to="/login" className="btn btn-primary">Sign up</Link>
      </nav>

      <section className="hero">
        <div>
          <h1>Study smarter with Kumo Cards</h1>
          <p>Create, study, and master flashcards at your own pace.</p>
          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary">Get started</Link>
            <a href="#features" className="btn btn-secondary">Learn more</a>
          </div>
          <div className="hero-features" id="features">
            <div><LuLayers />Create decks</div>
            <div><LuPlay />Study</div>
            <div><LuChartColumn />Track progress</div>
          </div>
        </div>
        <div className="hero-art">
          <Kumo mood="front" size={320} />
        </div>
      </section>
    </div>
  );
}
