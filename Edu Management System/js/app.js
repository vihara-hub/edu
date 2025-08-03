document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  fetch("js/data.json")
    .then(res => res.json())
    .then(data => {
      const user = data.users.find(u => u.username === username && u.password === password && u.role === role);
      if (user) {
        localStorage.setItem("role", role);
        localStorage.setItem("username", username);
        localStorage.setItem("students", JSON.stringify(data.students));
        localStorage.setItem("comments", JSON.stringify(data.comments));
        window.location.href = `dashboard_${role}.html`;
      } else {
        alert("Invalid login details.");
      }
    });
});