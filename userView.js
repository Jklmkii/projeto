export function renderUsers(users, onClick) {
  const ul = document.getElementById("users");
  ul.innerHTML = "";

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = user.name;

    li.onclick = () => onClick(user.id);

    ul.appendChild(li);
  });
}