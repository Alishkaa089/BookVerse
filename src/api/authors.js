import { apiRequest } from "./config";

export async function getAuthors({ page = 1, pageSize = 20 } = {}) {
  return apiRequest(
    `/authors?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(
      pageSize
    )}`,
    { method: "GET" }
  );
}

export async function getAuthorById(id) {
  return apiRequest(`/authors/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function createAuthor(payload) {
  return apiRequest("/authors", {
    method: "POST",
    body: payload,
  });
}

export async function updateAuthor(id, payload) {
  return apiRequest(`/authors/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: payload,
  });
}

export async function deleteAuthor(id) {
  return apiRequest(`/authors/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}


