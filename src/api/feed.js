import { apiRequest, USE_API_MOCKS, delay } from "./config";
import mockBooks from "../components/mockBooks";
import {
  loadMockReviews,
  ensureReviewHasBook,
} from "./mockData";

function buildMockFeed({ page, pageSize }) {
  const bookPosts = mockBooks.map((book, index) => ({
    id: `mock-post-${index + 1}`,
    type: "post",
    username: index % 2 === 0 ? "Demo Reader" : "BookVerse Writer",
    bookTitle: book.title,
    bookCover: book.coverImage,
    review:
      book.description?.slice(0, 120) ||
      "Really enjoying this book in the mock social feed!",
    likes: 5 + index,
    comments: [],
    timestamp: "Just now",
  }));

  const reviewPosts = loadMockReviews().map(ensureReviewHasBook).map((review) => ({
    id: review.id,
    type: "review",
    username: "Community Reviewer",
    bookTitle: review.book?.title,
    bookCover: review.book?.coverImage,
    review: review.text,
    rating: review.rating,
    reviewId: review.id,
    likes: 12,
    comments: [],
    timestamp: "Today",
  }));

  const combined = [...reviewPosts, ...bookPosts];
  combined.sort(() => Math.random() - 0.5);

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = combined.slice(start, end);

  return {
    items,
    total: combined.length,
    page,
    pageSize,
  };
}

export async function getFeed({ page = 1, pageSize = 20 } = {}) {
  if (USE_API_MOCKS) {
    await delay(300);
    return buildMockFeed({ page, pageSize });
  }
  return apiRequest(
    `/feed?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(
      pageSize
    )}`,
    { method: "GET" }
  );
}

