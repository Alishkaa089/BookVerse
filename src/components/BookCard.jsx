import React from "react";

function BookCard({ book, onClick }) {
  return (
    <div
      className="border rounded-lg shadow-sm bg-white hover:shadow-md transition cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-t-lg">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1">{book.title}</h3>
        <p className="text-xs text-gray-500">{book.author}</p>
      </div>
    </div>
  );
}

export default BookCard;
