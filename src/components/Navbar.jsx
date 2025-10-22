import { Sticker as Sticky, Plus, List, LogOut, LogIn, UserPlus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";

const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get the isAuthenticated and user state from Redux
  const { isAuthenticated, user } = useSelector((state) => state.auth);
console.log(user)
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Common styling for navigation links
  const getLinkClass = (path) => `flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
    pathname === path ? "bg-yellow-100 text-yellow-700" : "hover:bg-gray-100 text-gray-700"
  }`;

  // Links for authenticated users
  const authLinks = (
    <>
      <Link to="/" className={getLinkClass("/")}>
        <Plus size={18} />
        <span>Create</span>
      </Link>
      <Link to="/notes" className={getLinkClass("/notes")}>
        <List size={18} />
        <span>View All</span>
      </Link>
      <span className="flex items-center px-3 py-2 text-gray-700 font-medium">
        Welcome, {user?.name}
      </span>
      <button
        onClick={handleLogout}
        className="flex items-center gap-1 px-3 py-2 rounded-md transition-colors hover:bg-gray-100 text-gray-700"
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </>
  );

  // Links for guest users
  const guestLinks = (
    <>
      <Link to="/login" className={getLinkClass("/login")}>
        <LogIn size={18} />
        <span>Login</span>
      </Link>
      <Link to="/register" className={getLinkClass("/register")}>
        <UserPlus size={18} />
        <span>Register</span>
      </Link>
    </>
  );

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-yellow-600 font-bold text-xl">
            <Sticky size={24} />
            <span>Sticky Notes</span>
          </Link>
          <div className="flex gap-4">
            {isAuthenticated ? authLinks : guestLinks}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
