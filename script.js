// Header al hacer scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menú móvil con backdrop y tecla Escape
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const backdrop = document.querySelector(".nav-backdrop");

const setMenuState = (open) => {
  menu.classList.toggle("is-open", open);
  toggle.classList.toggle("is-open", open);
  backdrop?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
};

toggle.addEventListener("click", () => {
  setMenuState(!menu.classList.contains("is-open"));
});

backdrop?.addEventListener("click", () => setMenuState(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("is-open")) {
    setMenuState(false);
    toggle.focus();
  }
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenuState(false))
);

// Enlace activo en navegación según sección visible
const navLinks = document.querySelectorAll("[data-nav]");
const trackedSections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.nav))
  .filter(Boolean);

if (trackedSections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === entry.target.id);
        });
      });
    },
    { rootMargin: "-35% 0px -50% 0px" }
  );

  trackedSections.forEach((sec) => sectionObserver.observe(sec));
}

// Tabs del menú
const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = document.querySelectorAll(".menu-list");

const activateTab = (tab) => {
  tabs.forEach((t) => {
    t.classList.remove("is-active");
    t.setAttribute("aria-selected", "false");
  });
  panels.forEach((p) => p.classList.remove("is-active"));

  tab.classList.add("is-active");
  tab.setAttribute("aria-selected", "true");
  document.getElementById(tab.dataset.tab)?.classList.add("is-active");
};

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(index + dir + tabs.length) % tabs.length];
      activateTab(next);
      next.focus();
    }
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

// Formulario (demo sin backend) con feedback por campo
const form = document.querySelector(".contact-form");
const note = form.querySelector(".form-note");
const nombreInput = form.elements.nombre;
const emailInput = form.elements.email;

[nombreInput, emailInput].forEach((input) => {
  input.addEventListener("input", () => input.classList.remove("is-invalid"));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombreInput.value.trim();
  const email = emailInput.value.trim();
  const fecha = form.elements.fecha.value;
  const hora = form.elements.hora.value;
  const validEmail = /^\S+@\S+\.\S+$/.test(email);

  nombreInput.classList.toggle("is-invalid", !nombre);
  emailInput.classList.toggle("is-invalid", !validEmail);

  if (!nombre || !validEmail) {
    note.textContent = "Por favor, revisa tu nombre y tu email.";
    note.className = "form-note is-error";
    (!nombre ? nombreInput : emailInput).focus();
    return;
  }

  const fechaTexto = fecha ? ` para el ${fecha} a las ${hora}` : "";
  note.className = "form-note is-success";
  note.textContent = `¡Gracias, ${nombre}! Confirmamos tu solicitud${fechaTexto} en menos de 24\u00A0h.`;
  form.reset();
});

// Año del footer
document.getElementById("year").textContent = new Date().getFullYear();
