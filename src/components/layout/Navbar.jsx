import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROUTES } from "../../constants/routes";

const Navbar = () => {
  const { isAuthenticated, user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">My Website</div>
      <ul className="navbar-links">
        {isAuthenticated ? (
          <>
            <li>
              <NavLink to={ROUTES.HOME} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.ABOUT}>About</NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.CONTACT}>Contact</NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.DEMO}>Demo</NavLink>
            </li>
            {isAdmin && (
              <li>
                <NavLink to={ROUTES.USERS}>Users</NavLink>
              </li>
            )}
            <li className="navbar-user">
              <span>Hi, {user?.name}</span>
            </li>
            <li>
              <button
                type="button"
                className="navbar-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to={ROUTES.LOGIN}>Login</NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.SIGNUP}>Sign Up</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
