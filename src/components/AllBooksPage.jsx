import { useCallback, useEffect, useState } from "react";
import BookCard from "./BookCard";
import { getAllBooks } from "../api/books";

export function AllBooksPage({ onBookClick }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 12;
  const [hasMore, setHasMore] = useState(false);

  const fetchBooks = useCallback(
    async (pageToLoad = 1) => {
      setLoading(true);
      setError(null);
      try {
        const response = await getAllBooks({
          page: pageToLoad,
          pageSize,
        });
        const items = Array.isArray(response)
          ? response
          : response?.items || response?.data || [];

        const totalCount =
          response?.total ?? response?.meta?.total ?? items.length;

        setBooks(items);
        setHasMore(
          totalCount
            ? pageToLoad * pageSize < totalCount
            : items.length === pageSize
        );
      } catch (err) {
        setError(err.message || "Failed to load books.");
      } finally {
        setLoading(false);
      }
    },
    [pageSize]
  );

  useEffect(() => {
    fetchBooks(page);
  }, [fetchBooks, page]);

  const handlePrevious = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    if (hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-gray-900 dark:text-white">All Books</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Browse all books available in the BookVerse library
        </p>
      </div>

      {loading && (
        <div className="text-center py-16 text-gray-600 dark:text-gray-400">Loading books...</div>
      )}

      {error && !loading && (
        <div className="text-center py-16 text-red-600 dark:text-red-400">
          <p>{error}</p>
          <button
            className="mt-4 px-4 py-2 rounded-full bg-gray-900 hover:bg-gray-800 text-white dark:bg-purple-600 dark:hover:bg-purple-700"
            onClick={() => fetchBooks(page)}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && books.length === 0 && (
        <div className="text-center py-16 text-gray-600 dark:text-gray-400">
          No books available yet.
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {books.map((book) => (
              <BookCard
                key={book.id || book._id}
                book={book}
                onClick={() => onBookClick(book)}
              />
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={page === 1}
              className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-gray-600 dark:text-gray-400">Page {page}</span>
            <button
              onClick={handleNext}
              disabled={!hasMore}
              className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export default AllBooksPage;
