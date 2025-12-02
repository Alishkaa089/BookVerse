import { apiRequest } from "./config";

export async function followUser(userId) {
  return apiRequest(`/users/${encodeURIComponent(userId)}/follow`, {
    method: "POST",
  });
}

export async function unfollowUser(userId) {
  return apiRequest(`/users/${encodeURIComponent(userId)}/follow`, {
    method: "DELETE",
  });
}

export async function getFollowers(userId) {
  return apiRequest(`/users/${encodeURIComponent(userId)}/followers`, {
    method: "GET",
  });
}

export async function getFollowing(userId) {
  return apiRequest(`/users/${encodeURIComponent(userId)}/following`, {
    method: "GET",
  });
}


