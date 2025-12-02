import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Sidebar({ onDarkModeToggle, isDarkMode = false, onCreatePost, onCreateBook, isOpen = false, onClose }) {
  const { user } = useAuth();
  const isWriter = user?.role === "writer";
  return (
    <>
      {/* Mobile sidebar overlay */}
      <div
        className={`fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] z-40 flex flex-col border-r transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      >
      {/* Logo */}
      <Link
        to="/"
        className={`p-6 border-b transition-colors ${isDarkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-200 hover:bg-gray-100'}`}
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-purple-600' : 'bg-gray-900'}`}>
            <span className="text-white">📚</span>
          </div>
          <span className={`font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>BookVerse</span>
        </div>
      </Link>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-4 overflow-y-auto">
          <ul className="space-y-2">
            <li>
              <Link to="/social" onClick={onClose} className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                Social Feed
              </Link>
            </li>
            <li>
              <Link to="/reading-list" onClick={onClose} className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                My Reading List
              </Link>
            </li>
            <li>
              <Link to="/books" onClick={onClose} className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                All Books
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  onCreatePost();
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}
              >
                Create Post
              </button>
            </li>
            {/* New Book düyməsi yalnız writer-lər üçün görünür */}
            {isWriter && (
              <li>
                <button
                  onClick={() => {
                    onCreateBook();
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}
                >
                  New Book
                </button>
              </li>
            )}
          </ul>
        </nav>

        {/* Dark Mode Toggle */}
        <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <button
            onClick={onDarkModeToggle}
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
      
      {/* Desktop sidebar - always visible */}
      <div className={`hidden md:flex fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] z-40 flex-col border-r ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        {/* Logo */}
        <Link
          to="/"
          className={`p-6 border-b transition-colors ${isDarkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-200 hover:bg-gray-100'}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-purple-600' : 'bg-gray-900'}`}>
              <span className="text-white">📚</span>
            </div>
            <span className={`font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>BookVerse</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-4 overflow-y-auto">
          <ul className="space-y-2">
            <li>
              <Link to="/social" className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                Social Feed
              </Link>
            </li>
            <li>
              <Link to="/reading-list" className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                My Reading List
              </Link>
            </li>
            <li>
              <Link to="/books" className={`block px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                All Books
              </Link>
            </li>
            <li>
              <button
                onClick={onCreatePost}
                className={`w-full text-left px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}
              >
                Create Post
              </button>
            </li>
            {/* New Book düyməsi yalnız writer-lər üçün görünür */}
            {isWriter && (
              <li>
                <button
                  onClick={onCreateBook}
                  className={`w-full text-left px-4 py-3 rounded-lg ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}
                >
                  New Book
                </button>
              </li>
            )}
          </ul>
        </nav>

        {/* Dark Mode Toggle */}
        <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <button
            onClick={onDarkModeToggle}
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </>
  );
}
