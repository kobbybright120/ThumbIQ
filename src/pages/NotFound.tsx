import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-ink-900 text-text">
      <div className="text-center">
        <div className="text-accent text-xs uppercase tracking-[0.2em]">404</div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-text-muted mt-2">That route doesn't exist in the studio.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">Back to home</Link>
      </div>
    </div>
  );
}
