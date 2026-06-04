import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courts', label: 'Courts' },
  { to: '/calendar', label: 'Book a Slot' },
  { to: '/news', label: 'News' },
  { to: '/services', label: 'Memberships' },
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) =>
    location.pathname === path ? 'text-white font-semibold' : 'text-blue-200 hover:text-white';

  return (
    <nav className="bg-blue-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img src="/logo/logo.png" alt="SMS Sports Complex" className="h-10 w-auto object-contain" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-5 text-sm">
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className={isActive(to)}>
                {label}
              </Link>
            ))}
            {user && (
              <Link to="/my-bookings" className={isActive('/my-bookings')}>My Bookings</Link>
            )}
          </div>

          {/* Auth Buttons — Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-blue-300 text-sm">
                  Hi, <span className="text-white font-medium">{user.name.split(' ')[0]}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-blue-200 hover:text-white text-sm transition">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-500 hover:bg-blue-400 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-4 space-y-1 text-sm border-t border-blue-800 pt-3">
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={`block py-2 px-1 rounded ${location.pathname === to ? 'text-white font-semibold' : 'text-blue-200 hover:text-white'}`}
              >
                {label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/my-bookings" onClick={() => setMenuOpen(false)} className="block text-blue-200 hover:text-white py-2 px-1">My Bookings</Link>
                <button onClick={handleLogout} className="block text-red-400 hover:text-red-300 py-2 px-1">Logout</button>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="bg-blue-500 hover:bg-blue-400 text-white font-medium px-4 py-1.5 rounded-lg">Sign Up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
