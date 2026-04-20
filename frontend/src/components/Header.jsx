import ThemeToggle from "./ThemeToggle";
import { useNavigate } from "react-router-dom";

function Header() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <div>
        <h2>Welcome Back🔥</h2>
        <p>{user?.name|| "User"}</p>
      </div>

      <div className="header-actions">
        <ThemeToggle />

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;