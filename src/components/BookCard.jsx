import { useState } from "react";
import { useShelves } from "../context/ShelvesContext.jsx";

function BookCard({ book, onClick, enableShelfControls = true }) {
  const { shelves, addBookToShelf } = useShelves();
  const [status, setStatus] = useState(null);
  const [showShelfSelect, setShowShelfSelect] = useState(false);

  const coverImage =
    book.cover ||
    book.coverImage ||
    book.coverUrl ||
    book.image ||
    "/default-book-cover.png";
  const authorName = book.author || book.authorName || "Unknown author";
  
  // Get genres - handle both string and array formats
  const genres = book.genre 
    ? (Array.isArray(book.genre) ? book.genre : [book.genre])
    : [];
  
  // Get rating - handle different possible field names
  const rating = book.rating || book.averageRating || book.avgRating || null;

  const handleShelfChange = async (event) => {
    event.stopPropagation();
    const shelfId = event.target.value;
    if (!shelfId) return;
    try {
      await addBookToShelf(shelfId, book);
      setStatus({
        type: "success",
        message: `"${book.title}" ${shelves.find((s) => s.id === shelfId)?.name} siyahısına əlavə olundu`,
      });
      setShowShelfSelect(false);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Shelf-ə əlavə etmək alınmadı",
      });
    } finally {
      event.target.value = "";
      setTimeout(() => setStatus(null), 2500);
    }
  };

  const handleAddToReadingList = (e) => {
    e.stopPropagation();
    setShowShelfSelect(true);
  };

  return (
    <div
      className="border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-white dark:bg-gray-800 hover:shadow-md transition cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-t-lg">
        {coverImage ? (
          <img
            src={coverImage}
            alt={book.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2 text-gray-900 dark:text-white">
          {book.title}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1 mb-2">{authorName}</p>

        {/* Genres and Rating */}
        <div className="mb-2 flex items-center justify-between gap-2">
          {genres.length > 0 && (
            <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium">
              {genres[0]}
            </span>
          )}
          {rating && (
            <div className="flex items-center gap-1">
              <span className="text-xs text-yellow-500">★</span>
              <span className="text-xs text-gray-600 dark:text-gray-300">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default BookCard;
