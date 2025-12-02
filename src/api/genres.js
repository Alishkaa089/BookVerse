import { apiRequest } from "./config";

export async function getGenres() {
  return apiRequest("/genres", { method: "GET" });
}

export async function getGenreById(id) {
  return apiRequest(`/genres/${encodeURIComponent(id)}`, { method: "GET" });
}

export async function createGenre(payload) {
  return apiRequest("/genres", {
    method: "POST",
    body: payload,
  });
}

export async function updateGenre(id, payload) {
  return apiRequest(`/genres/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: payload,
  });
}

export async function deleteGenre(id) {
  return apiRequest(`/genres/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}


