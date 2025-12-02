import { Link } from "react-router-dom";

export default function Navigation({ isGuest = false, onShowLogin, onShowSignUp, isDarkMode = false, onToggleSidebar }) {
  return (
    <nav className={`fixed top-0 left-0 w-full h-16 z-50 border-b ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-black'}`}>
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Left side - Hamburger menu + Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Hamburger menu for mobile */}
          {!isGuest && (
            <button
              onClick={onToggleSidebar}
              className={`md:hidden p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              aria-label="Toggle sidebar"
            >
              <svg
                className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <span className={`text-xl font-bold ${isDarkMode ? 'text-purple-400' : 'text-gray-900'}`}>📚 BookVerse</span>
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isGuest ? (
            <>
              <button
                onClick={onShowLogin}
                className={`px-3 py-1 rounded-full text-sm ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
              >
                Login
              </button>
              <button
                onClick={onShowSignUp}
                className={`px-3 py-1 rounded-full text-sm ${isDarkMode ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`}
              >
                Register
              </button>
            </>
          ) : (
            <Link
              to="/profile"
              className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${isDarkMode ? 'bg-purple-600' : 'bg-gray-900'}`}
              title="Open Profile"
            >
              <span>👤</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
