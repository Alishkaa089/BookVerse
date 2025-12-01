import React from "react";
import BookCard from "./BookCard";

export function AllBooksPage({ books, onBookClick }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">All Books</h1>
        <p className="text-muted-foreground">
          Browse all books available in the BookVerse library
        </p>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No books available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onClick={() => onBookClick(book)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export default AllBooksPage;