import { Link } from "react-router-dom";

export default function Sidebar({ onDarkModeToggle, isDarkMode = false, onCreatePost, onCreateBook }) {
  return (
    <div className="fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-gray-800 border-r border-gray-700 z-40 flex flex-col">
      {/* Logo */}
      <Link
        to="/"
        className="p-6 border-b border-gray-700 hover:bg-gray-700/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white">📚</span>
          </div>
          <span className="text-white font-bold tracking-wide">BookVerse</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 overflow-y-auto">
        <ul className="space-y-2">
          <li>
            <Link to="/social" className="block px-4 py-3 rounded-lg hover:bg-gray-700">
              Social Feed
            </Link>
          </li>
          <li>
            <Link to="/reading-list" className="block px-4 py-3 rounded-lg hover:bg-gray-700">
              My Reading List
            </Link>
          </li>
          <li>
            <Link to="/books" className="block px-4 py-3 rounded-lg hover:bg-gray-700">
              All Books
            </Link>
          </li>
          <li>
            <button
              onClick={onCreatePost}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-700"
            >
              Create Post
            </button>
          </li>
          {/* ✅ New Book düyməsi artıq Link deyil, button */}
          <li>
            <button
              onClick={onCreateBook}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-700"
            >
              New Book
            </button>
          </li>
        </ul>
      </nav>

      {/* Dark Mode Toggle */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={onDarkModeToggle}
          className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? "🌙" : "☀️"}
        </button>
      </div>
    </div>
  );
}
