import { LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "./useAuth";

const links = [
  { name: "Overview", path: "/", end: true },
  { name: "Orders", path: "/orders" },
  { name: "Holdings", path: "/holdings" },
  { name: "Positions", path: "/positions" },
  { name: "Funds", path: "/funds" },
];
const frontendOrigin = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

const Menu = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const email = user?.email || "Signed in";

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      window.location.assign(`${frontendOrigin.replace(/\/$/, "")}/login`);
    }
  };

  return (
    <div className="d-flex align-items-center gap-2">
      <nav className="dash-nav">
        {links.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.end} className={({ isActive }) => `dash-nav-link ${isActive ? "active" : ""}`}>
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="position-relative">
        <button className="profile-trigger d-flex align-items-center gap-2" type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className="avatar">{(user?.name || "U").slice(0, 2).toUpperCase()}</span>
          <span className="profile-name small fw-semibold">{user?.name || "Account"}</span>
        </button>
        {open && (
          <div className="dropdown-menu dropdown-menu-end show shadow-sm border-0 mt-2" style={{ maxWidth: "calc(100vw - 2rem)", width: "19rem" }}>
            <div className="d-flex align-items-center gap-2 px-3 py-2 small text-secondary border-bottom" title={email}>
              <UserRound size={14} className="flex-shrink-0" />
              <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email}</span>
            </div>
            <button className="dropdown-item text-danger d-flex align-items-center gap-2 py-2" onClick={handleLogout}>
              <LogOut size={15} />Log out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
