import { apiRequest, USE_API_MOCKS, delay } from "./config";
import {
  loadMockReviews,
  saveMockReviews,
  generateId,
  ensureReviewHasBook,
} from "./mockData";

function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: items.slice(start, end),
    total: items.length,
    page,
    pageSize,
  };
}

export async function getReviews({ page = 1, pageSize = 20 } = {}) {
  if (USE_API_MOCKS) {
    await delay(200);
    const reviews = loadMockReviews().map(ensureReviewHasBook);
    return paginate(reviews, page, pageSize);
  }
  return apiRequest(
    `/reviews?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(
      pageSize
    )}`,
    {
      method: "GET",
    }
  );
}

export async function getReviewById(id) {
  if (USE_API_MOCKS) {
    await delay(150);
    const review = loadMockReviews().find((item) => item.id === id);
    if (!review) {
      throw new Error("Review not found");
    }
    return ensureReviewHasBook(review);
  }
  return apiRequest(`/reviews/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function createReview(payload) {
  if (USE_API_MOCKS) {
    await delay(250);
    const newReview = {
      id: generateId("review"),
      bookId: payload.bookId,
      rating: payload.rating,
      text: payload.text || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const next = [newReview, ...loadMockReviews()];
    saveMockReviews(next);
    return ensureReviewHasBook(newReview);
  }
  return apiRequest("/reviews", {
    method: "POST",
    body: payload,
  });
}

export async function updateReview(id, payload) {
  if (USE_API_MOCKS) {
    await delay(200);
    const next = loadMockReviews().map((review) =>
      review.id === id
        ? {
            ...review,
            rating: payload.rating ?? review.rating,
            text: payload.text ?? review.text,
            updatedAt: new Date().toISOString(),
          }
        : review
    );
    saveMockReviews(next);
    const updated = next.find((review) => review.id === id);
    return ensureReviewHasBook(updated);
  }
  return apiRequest(`/reviews/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: payload,
  });
}

export async function deleteReview(id) {
  if (USE_API_MOCKS) {
    await delay(150);
    const remaining = loadMockReviews().filter((review) => review.id !== id);
    saveMockReviews(remaining);
    return { id };
  }
  return apiRequest(`/reviews/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

