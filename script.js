// 1) Dark mode (saved in the browser)
const themeBtn = document.getElementById("themeBtn");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

setTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 2) Menu filter
const filters = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".item");

filters.forEach(function (button) {
  button.addEventListener("click", function () {
    filters.forEach(function (b) { b.classList.remove("selected"); });
    button.classList.add("selected");

    const type = button.dataset.type;
    items.forEach(function (item) {
      const show = type === "all" || item.dataset.type === type;
      item.classList.toggle("hidden", !show);
    });
  });
});

// 3) Contact form validation
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
      result.textContent = "Please fill in all fields.";
      result.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
      result.textContent = "Please enter a valid email.";
      result.style.color = "red";
    } else {
      result.textContent = "Thank you, " + name + "! Your message was sent.";
      result.style.color = "green";
      form.reset();
    }
  });
}
