import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container">
      <div className="page-head">
        <div className="kicker">404</div>
        <h1>This page is not here.</h1>
        <p>The link may be outdated. Head back to the homepage or browse selected work.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/">
            Home
          </Link>
          <Link className="btn btn-outline" href="/projects/">
            Work
          </Link>
        </div>
      </div>
    </div>
  );
}
