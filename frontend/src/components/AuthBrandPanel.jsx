import { Link } from 'react-router-dom';

export default function AuthBrandPanel({ headline, subtext }) {
  return (
    <div className="auth-brand-panel">
      <Link to="/" className="auth-brand-logo">
        CUSTOM<span>LOOKS</span>
      </Link>
      <div className="auth-brand-copy">
        <h2>{headline}</h2>
        <p>{subtext}</p>
      </div>
      <div className="auth-brand-accent" />
    </div>
  );
}
