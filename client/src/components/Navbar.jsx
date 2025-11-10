import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCartSummary } from "../state/cart.jsx"; // ✅ reactive Zustand selector
import { useAuth } from "../state/auth.jsx";
import { useTheme } from "../state/theme.jsx";
import SearchBar from "./SearchBar";

export default function Navbar({ onCartClick }) {
  const { totalQty } = useCartSummary(); // ✅ live cart updates
  const { user, logout } = useAuth();
  const { dark, setDark } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto py-3 px-4 flex items-center gap-4">
        {/* --- Brand Logo --- */}
        <Link
          to="/"
          className="text-2xl font-black tracking-tight flex items-center"
        >
          <span className="text-blue-600">Lux</span>
          <span className="text-gray-900 dark:text-gray-100">Kart</span>
        </Link>
<NavLink to="/orders" className="hover:underline">My Orders</NavLink>

        {/* --- Search Bar --- */}
        <div className="flex-1 mx-4 hidden sm:block">
          <SearchBar />
        </div>

        {/* --- Right Navigation --- */}
        <nav className="ml-auto flex items-center gap-3 text-sm">
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `hover:underline ${
                isActive ? "font-semibold text-blue-600" : ""
              }`
            }
          >
            Shop
          </NavLink>

          {/* --- Open Cart Drawer Instead of Navigating --- */}
          <button
            onClick={onCartClick}
            className="hover:underline flex items-center gap-1 font-medium text-gray-800 dark:text-gray-100"
          >
            🛒 Cart ({totalQty})
          </button>

          {/* --- Auth Buttons --- */}
          {user ? (
            <div className="flex items-center gap-2">
              {user.role === "admin" && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `hover:underline ${
                      isActive ? "font-semibold text-blue-600" : ""
                    }`
                  }
                >
                  Admin
                </NavLink>
              )}
              <NavLink
                to="/account"
                className={({ isActive }) =>
                  `hover:underline ${
                    isActive ? "font-semibold text-blue-600" : ""
                  }`
                }
              >
                Account
              </NavLink>
              <button
                className="btn-ghost text-gray-700 dark:text-gray-200 hover:underline"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `hover:underline ${
                    isActive ? "font-semibold text-blue-600" : ""
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `hover:underline ${
                    isActive ? "font-semibold text-blue-600" : ""
                  }`
                }
              >
                Sign up
              </NavLink>
            </>
          )}

          {/* --- Dark Mode Toggle --- */}
          <button
            className="btn-ghost text-lg ml-2"
            title="Toggle theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>

      {/* --- Mobile Search Bar --- */}
      <div className="sm:hidden px-4 pb-3">
        <SearchBar />
      </div>
    </header>
  );
}
