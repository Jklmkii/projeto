export function renderPosts(posts, onClick) {
  const ul = document.getElementById("posts");
  ul.innerHTML = "";

  posts.forEach(post => {
    const li = document.createElement("li");
    li.textContent = post.title;

    li.onclick = () => onClick(post.id);

    ul.appendChild(li);
  });
}