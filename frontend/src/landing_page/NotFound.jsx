import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-dark text-white">

      <h1 className="display-1 fw-bold text-primary">
        404
      </h1>

      <p className="fs-4 text-secondary">
        Page Not Found
      </p>

      <p className="text-secondary mb-4">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="btn btn-primary px-4 py-2"
      >
        Go Home
      </Link>

    </div>
  );
}