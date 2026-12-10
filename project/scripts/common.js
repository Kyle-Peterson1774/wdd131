const menuButton = document.querySelector("#menu");
const primaryNav = document.querySelector("#primary-nav");

menuButton.addEventListener("click", () => {
  primaryNav.classList.toggle("open");
  const isOpen = primaryNav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", `${isOpen}`);
  menuButton.textContent = isOpen ? `✕` : `☰`;
});

document.querySelector("#year").textContent = `${new Date().getFullYear()}`;
document.querySelector("#last-modified").textContent = `Last modified: ${document.lastModified}`;
