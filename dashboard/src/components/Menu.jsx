import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Menu = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.assign(import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/", end: true },
    { name: "Orders", path: "/orders" },
    { name: "Holdings", path: "/holdings" },
    { name: "Positions", path: "/positions" },
    { name: "Funds", path: "/funds" },
  ];

  return (
    <div className="d-flex align-items-center gap-4">
      {/* Navigation */}
      <ul className="navbar-nav flex-row gap-4">
        {menuItems.map((item) => (
          <li className="nav-item" key={item.path}>
            <NavLink
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `nav-link px-0 ${
                  isActive ? "text-dark fw-medium" : "text-secondary"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Divider */}
      <div className="vr opacity-25"></div>

      {/* Profile */}
      <div className="position-relative">
        <button
          className="btn bg-transparent border-0 d-flex align-items-center gap-2 px-0"
          type="button"
          onClick={() => setProfileOpen(!profileOpen)}
        >
          {/* Avatar */}
          <div
            className="rounded-circle bg-light text-primary d-flex align-items-center justify-content-center"
            style={{
              width: "32px",
              height: "32px",
              fontSize: "12px",
            }}
          >
            {(user?.name || "U").slice(0, 2).toUpperCase()}
          </div>

          <span className="small text-secondary">{user?.name || "User"}</span>
        </button>

        {/* Dropdown */}
        {profileOpen && (
          <ul
            className="dropdown-menu dropdown-menu-end show profile-dropdown"
            style={{
              position: "absolute",
              right: 0,
              top: "100%",
              marginTop: "8px",
            }}
          >
            <li>
              <button className="dropdown-item">Profile</button>
            </li>

            <li>
              <button className="dropdown-item">Settings</button>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Menu;
