const menu = document.querySelector("[data-menu]");
const button = document.querySelector(".menu-toggle");
const list = document.querySelector(".menu-list");

button?.addEventListener("click", () => {
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  list.classList.toggle("is-open", !isOpen);
});

list?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  list.querySelectorAll(".menu-item").forEach((item) => item.classList.remove("is-active"));
  link.classList.add("is-active");
  if (window.matchMedia("(max-width: 760px)").matches) {
    button.setAttribute("aria-expanded", "false");
    list.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !list?.classList.contains("is-open")) return;
  button.setAttribute("aria-expanded", "false");
  list.classList.remove("is-open");
  button.focus();
});

menu?.addEventListener("mouseleave", () => {
  if (window.matchMedia("(max-width: 760px)").matches) return;
  list.querySelectorAll(".menu-item").forEach((item, index) => item.classList.toggle("is-active", index === 0));
});
