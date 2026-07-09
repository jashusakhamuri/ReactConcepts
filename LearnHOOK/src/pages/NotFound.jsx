import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div>
      <div className="eyebrow">404</div>
      <h1 className="page-title">This route doesn't exist</h1>
      <p className="tagline">
        Whatever you were looking for isn't wired up. <Link to="/" style={{ color: 'var(--primary)' }}>Go back home</Link>.
      </p>
    </div>
  );
}
