(() => {
  const header = document.querySelector(".site-header");
  const menu = document.querySelector(".mobile-menu");
  const toggle = document.querySelector(".menu-toggle");
  const close = document.querySelector(".menu-close");
  const links = menu.querySelectorAll("a");

  const syncHeader = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setMenu(true));
  close.addEventListener("click", () => setMenu(false));
  links.forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });
})();