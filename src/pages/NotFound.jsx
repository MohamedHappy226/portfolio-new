import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main className="notfound container">
      <span className="numlabel">404 / NOT FOUND</span>
      <h1>This page doesn’t exist.</h1>
      <p className="lead">The link may be old or mistyped. Everything lives on the home page now.</p>
      <Link to="/" className="btn btn--primary">
        <FiArrowLeft /> Back to the home page
      </Link>
    </main>
  );
}
