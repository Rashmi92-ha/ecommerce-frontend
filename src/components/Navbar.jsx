import { Link, NavLink } from "react-router";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { logoutUser } from "../redux/authSlice";
import { useAuth } from "../hooks/useAuth";

const linkClass = ({ isActive }) =>
  `text-sm font-medium ${isActive ? "text-indigo-600" : "text-gray-600 hover:text-indigo-600"}`;

const Navbar = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isAdmin } = useAuth();

  const handleLogout = () => {
    dispatch(logoutUser());
    toast.success("Logged out");
  };

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          ShopEasy
        </Link>

        <div className="flex items-center gap-5">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}

          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={linkClass}>
                {user.name}
              </NavLink>
              <button
                onClick={handleLogout}
                className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <Link
                to="/register"
                className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
