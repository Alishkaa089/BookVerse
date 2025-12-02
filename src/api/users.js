import { apiRequest, USE_API_MOCKS, delay } from "./config";
import { loadMockAccount, saveMockAccount } from "./mockStorage";
import { loadMockShelves } from "./mockData";
import { loadMockReviews, ensureReviewHasBook } from "./mockData";

function accountToProfile(account) {
  return {
    id: account.id,
    name: `${account.name}${
      account.surname ? ` ${account.surname}` : ""
    }`.trim(),
    firstName: account.name,
    surname: account.surname,
    email: account.email,
    role: account.role,
    bio: account.bio,
    avatarUrl: account.avatarUrl || null,
  };
}

export async function getCurrentUserProfile() {
  if (USE_API_MOCKS) {
    await delay(200);
    const account = loadMockAccount();
    return accountToProfile(account);
  }
  return apiRequest("/users/me", { method: "GET" });
}

export async function updateProfile(payload) {
  if (USE_API_MOCKS) {
    await delay(200);
    const account = loadMockAccount();
    const updated = {
      ...account,
      name: payload.name ?? account.name,
      surname: payload.surname ?? account.surname,
      bio: payload.bio ?? account.bio,
      role: payload.role ?? account.role,
    };
    saveMockAccount(updated);
    return accountToProfile(updated);
  }
  return apiRequest("/users/me", {
    method: "PUT",
    body: payload,
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function updateProfilePicture(file) {
  if (USE_API_MOCKS) {
    const imageData = file ? await readFileAsDataUrl(file) : null;
    const account = loadMockAccount();
    const updated = {
      ...account,
      avatarUrl: imageData || account.avatarUrl,
    };
    saveMockAccount(updated);
    return accountToProfile(updated);
  }

  const formData = new FormData();
  formData.append("image", file);

  return apiRequest("/users/me/avatar", {
    method: "POST",
    headers: {
      "Content-Type": undefined,
    },
    body: formData,
  });
}

export async function deleteProfilePicture() {
  if (USE_API_MOCKS) {
    await delay(150);
    const account = loadMockAccount();
    const updated = { ...account, avatarUrl: null };
    saveMockAccount(updated);
    return accountToProfile(updated);
  }
  return apiRequest("/users/me/avatar", {
    method: "DELETE",
  });
}

export async function getUserByUsername(username) {
  if (USE_API_MOCKS) {
    await delay(200);
    const account = loadMockAccount();
    if (account.email.split("@")[0] === username) {
      return accountToProfile(account);
    }
    throw new Error("Mock user not found");
  }
  return apiRequest(`/users/${encodeURIComponent(username)}`, {
    method: "GET",
  });
}

export async function searchUsers(query) {
  if (USE_API_MOCKS) {
    await delay(150);
    const account = loadMockAccount();
    const matches =
      !query ||
      account.name.toLowerCase().includes(query.toLowerCase()) ||
      account.email.toLowerCase().includes(query.toLowerCase())
        ? [accountToProfile(account)]
        : [];
    return matches;
  }
  return apiRequest(`/users/search?q=${encodeURIComponent(query)}`, {
    method: "GET",
  });
}

export async function getMyShelves() {
  if (USE_API_MOCKS) {
    await delay(200);
    return loadMockShelves();
  }
  return apiRequest("/users/me/shelves", { method: "GET" });
}

export async function getMyReviews() {
  if (USE_API_MOCKS) {
    await delay(200);
    return loadMockReviews().map(ensureReviewHasBook);
  }
  return apiRequest("/users/me/reviews", { method: "GET" });
}

