import { Link } from "react-router-dom";

export default function Navigation({ isGuest = false, onShowLogin, onShowSignUp }) {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-gray-800 border-b border-gray-700 z-50 text-white">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo fixed left */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-purple-400 text-xl font-bold">📚 BookVerse</span>
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isGuest ? (
            <>
              <button
                onClick={onShowLogin}
                className="px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 text-sm"
              >
                Login
              </button>
              <button
                onClick={onShowSignUp}
                className="px-3 py-1 rounded-full bg-purple-600 hover:bg-purple-700 text-sm"
              >
                Register
              </button>
            </>
          ) : (
            <Link
              to="/profile"
              className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center cursor-pointer"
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
