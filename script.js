// Header al hacer scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menú móvil
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Tabs del menú
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".menu-list");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    panels.forEach((p) => p.classList.remove("is-active"));

    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.dataset.tab).classList.add("is-active");
  });
});

// Animaciones al entrar en viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

// Formulario (demo sin backend)
const form = document.querySelector(".contact-form");
const note = form.querySelector(".form-note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();

  if (!nombre || !/^\S+@\S+\.\S+$/.test(email)) {
    note.textContent = "Por favor, revisa tu nombre y tu email.";
    note.style.color = "#b3402a";
    return;
  }

  note.style.color = "";
  note.textContent = `¡Gracias, ${nombre}! Te confirmamos la mesa en menos de 24 h.`;
  form.reset();
});

// Año del footer
document.getElementById("year").textContent = new Date().getFullYear();
