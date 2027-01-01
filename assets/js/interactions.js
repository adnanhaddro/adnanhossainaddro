(() => {
  document.querySelectorAll(".skill-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const group = button.closest(".skill-group");
      const open = group.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.querySelector(".skill-plus").textContent = open ? "−" : "+";
    });
  });

  document.querySelectorAll("[data-placeholder-link]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Replace this placeholder with your actual profile URL before publishing.");
    });
  });

  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    note.textContent = "Your details are valid, but sending is disabled until an email or backend service is configured.";
  });

  const cursor = document.querySelector(".cursor");
  const finePointer = window.matchMedia("(pointer:fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reducedMotion) {
    window.addEventListener("mousemove", event => {
      cursor.style.opacity = "1";
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    }, { passive: true });
    document.querySelectorAll("a,button,input,textarea").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("active"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });
  }
})();