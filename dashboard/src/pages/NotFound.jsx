const NotFound = () => {
  return (
    <div className="container-fluid text-center py-5">
      <h1 className="display-4 fw-bold">404</h1>

      <h4 className="mb-3">
        Page Not Found
      </h4>

      <p className="text-secondary">
        The page you're looking for doesn't exist.
      </p>

      <a href="/" className="btn btn-primary">
        Go to Dashboard
      </a>
    </div>
  );
};

export default NotFound;