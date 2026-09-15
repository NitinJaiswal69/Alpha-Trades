import { Link, NavLink } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar navbar-expand-lg sticky-top site-nav">
    <div className="container py-2">
      <Link
        className="navbar-brand d-flex align-items-center gap-2"
        to="/"
        aria-label="Alpha home"
      >
        <span className="brand-mark">A</span>
        <span className="brand-name">Alpha</span>
      </Link>
      <button
        className="navbar-toggler border-0 shadow-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#site-menu"
        aria-controls="site-menu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="site-menu">
        <div className="navbar-nav mx-lg-auto gap-lg-3">
          <NavLink className="nav-link" to="/product">
            Products
          </NavLink>
          <NavLink className="nav-link" to="/pricing">
            Pricing
          </NavLink>
          <NavLink className="nav-link" to="/about">
            About
          </NavLink>
          <NavLink className="nav-link" to="/support">
            Support
          </NavLink>
        </div>
        <div className="d-flex gap-2 mt-3 mt-lg-0">
          <Link className="btn btn-sm btn-light border px-3" to="/login">
            Log in
          </Link>
          <Link className="btn btn-sm nav-cta text-white px-3" to="/signup">
            Get started
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
