import { useState, useEffect } from "react";
import { useShelves } from "../context/ShelvesContext.jsx";
import { getBookById } from "../api/books";
import { getReviews } from "../api/reviews";

function BookDetailModal({ book, onClose, isDarkMode = false }) {
  const { shelves, addBookToShelf } = useShelves();
  const [bookDetails, setBookDetails] = useState(book);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showShelfSelect, setShowShelfSelect] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const loadBookDetails = async () => {
      if (!book?.id && !book?._id) return;
      
      setLoading(true);
      try {
        const bookId = book.id || book._id;
        const [bookData, reviewsData] = await Promise.all([
          getBookById(bookId),
          getReviews({ page: 1, pageSize: 100 })
        ]);
        
        setBookDetails(bookData);
        
        // Filter reviews for this book
        const bookReviews = reviewsData?.items || reviewsData || [];
        const filteredReviews = bookReviews.filter(
          (review) => 
            String(review.bookId) === String(bookId) ||
            String(review.book?.id) === String(bookId) ||
            String(review.book?._id) === String(bookId)
        );
        
        // If no reviews found in API, use reviews from book object
        if (filteredReviews.length === 0 && bookData.reviews) {
          setReviews(bookData.reviews.map((r, idx) => ({
            id: r.id || idx,
            username: r.username || "Anonymous",
            rating: r.rating || 5,
            text: r.comment || r.text || "",
            createdAt: r.date || new Date().toISOString(),
          })));
        } else {
          setReviews(filteredReviews);
        }
      } catch (err) {
        console.error("Error loading book details:", err);
        // Fallback to book prop if API fails
        if (book.reviews) {
          setReviews(book.reviews.map((r, idx) => ({
            id: r.id || idx,
            username: r.username || "Anonymous",
            rating: r.rating || 5,
            text: r.comment || r.text || "",
            createdAt: r.date || new Date().toISOString(),
          })));
        }
      } finally {
        setLoading(false);
      }
    };

    loadBookDetails();
  }, [book]);

  const handleShelfChange = async (event) => {
    const shelfId = event.target.value;
    if (!shelfId) return;
    try {
      await addBookToShelf(shelfId, bookDetails);
      setStatus({
        type: "success",
        message: `"${bookDetails.title}" ${shelves.find((s) => s.id === shelfId)?.name} siyahısına əlavə olundu`,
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

  const handleAddToReadingList = () => {
    setShowShelfSelect(true);
  };

  const coverImage =
    bookDetails?.cover ||
    bookDetails?.coverImage ||
    bookDetails?.coverUrl ||
    bookDetails?.image ||
    "/default-book-cover.png";
  
  const authorName = bookDetails?.author || bookDetails?.authorName || "Unknown author";
  const genre = bookDetails?.genre || (Array.isArray(bookDetails?.genres) ? bookDetails.genres[0] : null);
  const rating = bookDetails?.rating || bookDetails?.averageRating || bookDetails?.avgRating || null;
  const description = bookDetails?.description || "";

  const renderStars = (rating) => {
    const roundedRating = Math.round(rating * 2) / 2; // Round to nearest 0.5
    const fullStars = Math.floor(roundedRating);
    const hasHalfStar = roundedRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-500 text-sm">★</span>
        ))}
        {hasHalfStar && (
          <span key="half" className="text-yellow-500 text-sm">★</span>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 text-sm">★</span>
        ))}
      </div>
    );
  };

  const getInitials = (username) => {
    return username ? username.charAt(0).toUpperCase() : "?";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", { 
        year: "numeric", 
        month: "short", 
        day: "numeric" 
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className={`fixed inset-0 z-50 overflow-y-auto ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-center min-h-screen">
            <p className={isDarkMode ? "text-gray-300" : "text-gray-600"}>Loading book details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 z-50 overflow-y-auto animate-fadeIn ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={onClose}
            className={`flex items-center gap-2 transition-colors group ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-medium">Back to Home</span>
          </button>
        </div>

        {/* Content */}
        <div className={!isDarkMode ? 'bg-white rounded-xl p-8 shadow-lg' : ''}>
          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            {/* Left Column - Image */}
            <div className="flex-shrink-0">
              <div className="w-full lg:w-64 h-96 lg:h-[28rem] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-lg">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt={bookDetails?.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    No Image
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="flex-1">
              <h1 className={`text-4xl lg:text-5xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {bookDetails?.title}
              </h1>
              <p className={`text-xl mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>by {authorName}</p>

              {/* Genre Tag and Rating */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {genre && (
                  <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-semibold shadow-sm">
                    {genre}
                  </span>
                )}
                {rating && (
                  <div className="flex items-center gap-2">
                    {renderStars(rating)}
                    <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{rating.toFixed(1)} / 5.0</span>
                  </div>
                )}
              </div>

              {/* Description */}
              {description && (
                <div className="mb-8">
                  <p className={`leading-7 text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{description}</p>
                </div>
              )}

              {/* Add to Reading List Button */}
              {!showShelfSelect && shelves?.length > 0 && (
                <button
                  onClick={handleAddToReadingList}
                  className={`flex items-center gap-2 px-6 py-3 text-white rounded-lg transition-all shadow-md hover:shadow-lg font-medium ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-800'}`}
                >
                  <span className="text-xl">+</span>
                  <span>Add to Reading List</span>
                </button>
              )}

              {/* Shelf Select Dropdown */}
              {showShelfSelect && shelves?.length > 0 && (
                <div className="mb-4">
                  <select
                    className={`w-full max-w-xs border-2 rounded-lg px-4 py-3 text-sm focus:outline-none transition ${isDarkMode ? 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200' : 'border-gray-300 focus:border-gray-500 focus:ring-2 focus:ring-gray-200'}`}
                    defaultValue=""
                    onChange={handleShelfChange}
                    onBlur={() => setShowShelfSelect(false)}
                    autoFocus
                  >
                    <option value="">Shelf seç</option>
                    {shelves.map((shelf) => (
                      <option key={shelf.id} value={shelf.id}>
                        {shelf.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Status Message */}
              {status && (
                <div className="mt-4">
                  <p
                    className={`text-sm font-medium ${
                      status.type === "success" ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {status.message}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* User Reviews Section */}
          <div className={`border-t pt-8 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>User Reviews</h2>
            {reviews.length === 0 ? (
              <div className={`text-center py-12 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No reviews yet. Be the first to review this book!</p>
              </div>
            ) : (
              <div className="space-y-5">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className={`rounded-xl p-5 border hover:shadow-md transition-shadow ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {getInitials(review.username)}
                      </div>

                      {/* Review Content */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{review.username}</span>
                          {review.rating && (
                            <div className="flex items-center">
                              {renderStars(review.rating)}
                            </div>
                          )}
                        </div>
                        <p className={`mb-3 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{review.text || review.comment}</p>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {formatDate(review.createdAt || review.date)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailModal;

