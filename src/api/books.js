import { apiRequest, USE_API_MOCKS, delay } from "./config";
import mockBooks from "../components/mockBooks";
import { loadCreatedBooks, saveCreatedBook } from "./mockStorage";

export async function getAllBooks({ page = 1, pageSize = 20 } = {}) {
  if (USE_API_MOCKS) {
    await delay(300);
    const createdBooks = loadCreatedBooks();
    const allBooks = [...mockBooks, ...createdBooks];
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const items = allBooks.slice(start, end);
    return {
      items,
      total: allBooks.length,
      page,
      pageSize,
    };
  }
  return apiRequest(
    `/books?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(
      pageSize
    )}`,
    { method: "GET" }
  );
}

export async function getBookById(id) {
  if (USE_API_MOCKS) {
    await delay(150);
    const createdBooks = loadCreatedBooks();
    const allBooks = [...mockBooks, ...createdBooks];
    const book =
      allBooks.find(
        (b) => String(b.id) === String(id) || String(b._id) === String(id)
      ) || null;
    if (!book) {
      throw new Error("Book not found (mock)");
    }
    return book;
  }
  return apiRequest(`/books/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function updateBookStatus(id, status) {
  if (USE_API_MOCKS) {
    await delay(150);
    return { id, status, updatedAt: new Date().toISOString() };
  }
  return apiRequest(`/books/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: { status },
  });
}

export async function createBook(bookData) {
  if (USE_API_MOCKS) {
    await delay(200);
    const newBook = {
      ...bookData,
      id: bookData.id || `book-${Date.now()}`,
      rating: bookData.rating || 0,
      reviews: bookData.reviews || [],
      createdAt: new Date().toISOString(),
    };
    saveCreatedBook(newBook);
    return newBook;
  }
  return apiRequest("/books", {
    method: "POST",
    body: bookData,
  });
}


