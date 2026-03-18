import { getUsers, getPostsByUser, getCommentsByPost } from "../models/api.js";
import { renderUsers } from "../views/userView.js";
import { renderPosts } from "../views/postView.js";
import { renderComments } from "../views/commentView.js";

async function init() {
  const users = await getUsers();

  renderUsers(users, async (userId) => {
    const posts = await getPostsByUser(userId);

    renderPosts(posts, async (postId) => {
      const comments = await getCommentsByPost(postId);
      renderComments(comments);
    });
  });
}

init();