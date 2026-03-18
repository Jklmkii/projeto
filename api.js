const API = "https://jsonplaceholder.typicode.com";

async function fetchWithErrorHandling(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Erro HTTP: " + res.status);
    }

    return await res.json();
  } catch (error) {
    console.error("Erro:", error);
    return [];
  }
}

export async function getUsers() {
  return fetchWithErrorHandling(`${API}/users`);
}

export async function getPostsByUser(userId) {
  return fetchWithErrorHandling(`${API}/posts?userId=${userId}`);
}

export async function getCommentsByPost(postId) {
  return fetchWithErrorHandling(`${API}/comments?postId=${postId}`);
}