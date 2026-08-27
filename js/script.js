document.getElementById("year").textContent = new Date().getFullYear();

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", () => {
  header.classList.toggle("nav-open");
});

document.querySelectorAll('.nav a, .header-cta').forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
  });
});
