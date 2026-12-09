import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="site-nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? "aktif" : "")}
      >
        Ana Sayfa
      </NavLink>
      <NavLink
        to="/events"
        className={({ isActive }) => (isActive ? "aktif" : "")}
      >
        Etkinlikler
      </NavLink>

      {user ? (
        <>
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? "aktif" : "")}
          >
            Yönetim
          </NavLink>
          <div className="nav-oturum">
            <span className="nav-kullanici">{user.name}</span>
            <button
              type="button"
              className="nav-cikis"
              onClick={handleLogout}
            >
              Çıkış
            </button>
          </div>
        </>
      ) : (
        <>
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "aktif" : "")}
          >
            Giriş
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) => (isActive ? "aktif" : "")}
          >
            Kayıt
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;
