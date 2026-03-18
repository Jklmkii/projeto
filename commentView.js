export function renderComments(comments) {
  const ul = document.getElementById("comments");
  ul.innerHTML = "";

  comments.forEach(comment => {
    const li = document.createElement("li");
    li.textContent = comment.body;

    ul.appendChild(li);
  });
}