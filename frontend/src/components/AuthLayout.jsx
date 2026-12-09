// The notebook page used by Login and Register.
// title + subtitle go at the top, and the form goes inside (children).
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      {/* decorations (hidden on small screens) */}
      <img className="deco deco-cloud1" src="/kumo-ui/login/doodle-cloud-1.png" alt="" />
      <img className="deco deco-cloud2" src="/kumo-ui/login/doodle-cloud-2.png" alt="" />
      <img className="deco deco-heart" src="/kumo-ui/login/doodle-heart.png" alt="" />
      <img className="deco deco-kumo float" src="/kumo-ui/login/kumo-reading.png" alt="" />
      <img className="deco deco-mug" src="/kumo-ui/login/mug-books.png" alt="" />

      <div className="notebook">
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
  );
}
