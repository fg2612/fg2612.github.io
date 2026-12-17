// Portafolio FG — JS mínimo y sin dependencias.
// 1) Año actual en el footer. 2) Aparición suave de secciones al hacer scroll.
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Año dinámico.
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Reveal al entrar en viewport (respeta prefers-reduced-motion vía CSS).
  const objetivos = document.querySelectorAll(".section, .hero");
  objetivos.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    objetivos.forEach((el) => obs.observe(el));
  } else {
    // Sin soporte: mostrar todo.
    objetivos.forEach((el) => el.classList.add("visible"));
  }

  // Recordatorio amable si el contacto sigue con el placeholder.
  const ph = document.querySelector("[data-contact-placeholder]");
  if (ph) {
    ph.addEventListener("click", (ev) => {
      ev.preventDefault();
      alert("Editá index.html: reemplazá este botón por tu email (mailto:) o tu WhatsApp (wa.me).");
    });
  }
});
