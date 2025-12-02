import { apiRequest } from "./config";

export async function getQuotes({ page = 1, pageSize = 20 } = {}) {
  return apiRequest(
    `/quotes?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(
      pageSize
    )}`,
    { method: "GET" }
  );
}

export async function getQuoteById(id) {
  return apiRequest(`/quotes/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function createQuote(payload) {
  return apiRequest("/quotes", {
    method: "POST",
    body: payload,
  });
}

export async function updateQuote(id, payload) {
  return apiRequest(`/quotes/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: payload,
  });
}

export async function deleteQuote(id) {
  return apiRequest(`/quotes/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}


