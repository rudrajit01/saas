import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2>SaaS App</h2>

      <Link
        to="/dashboard"
        className={location.pathname === "/dashboard" ? "active" : ""}
      >
        Dashboard
      </Link>

      <Link
        to="/notes"
        className={location.pathname === "/notes" ? "active" : ""}
      >
        Notes
      </Link>

      <Link
        to="/tasks"
        className={location.pathname === "/tasks" ? "active" : ""}
      >
        Tasks
      </Link>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
}

export default Sidebar;