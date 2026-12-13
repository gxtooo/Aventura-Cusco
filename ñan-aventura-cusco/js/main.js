document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú hamburguesa accesible (Requisito R09)
  const btnMenu = document.getElementById("btn-menu-movil");
  const navMenu = document.getElementById("menu-principal");

  if (btnMenu && navMenu) {
    btnMenu.addEventListener("click", () => {
      const expandido = btnMenu.getAttribute("aria-expanded") === "true";
      btnMenu.setAttribute("aria-expanded", String(!expandido));
      navMenu.classList.toggle("hidden");
    });
  }

  // 2. Acordeón accesible para FAQ (Requisito R10)
  const botonesAcordeon = document.querySelectorAll("[data-accordion-btn]");
  botonesAcordeon.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expandido = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);

      btn.setAttribute("aria-expanded", String(!expandido));
      if (panel) panel.classList.toggle("hidden");
    });
  });

  // 3. Carrusel accesible para Testimonios (Requisito R10)
  const slides = document.querySelectorAll("[data-carousel-slide]");
  const btnPrev = document.getElementById("carousel-prev");
  const btnNext = document.getElementById("carousel-next");

  if (slides.length > 0 && btnPrev && btnNext) {
    let indiceActual = 0;

    const mostrarSlide = (nuevoIndice) => {
      slides[indiceActual].classList.add("hidden");
      indiceActual = (nuevoIndice + slides.length) % slides.length;
      slides[indiceActual].classList.remove("hidden");
    };

    btnPrev.addEventListener("click", () => mostrarSlide(indiceActual - 1));
    btnNext.addEventListener("click", () => mostrarSlide(indiceActual + 1));
  }

  // 4. Lightbox accesible con tecla Escape para Galería (Requisito R10)
  const modalLightbox = document.getElementById("lightbox-modal");
  const imgLightbox = document.getElementById("lightbox-img");
  const captionLightbox = document.getElementById("lightbox-caption");
  const btnCerrarLightbox = document.getElementById("lightbox-close");
  const triggersGaleria = document.querySelectorAll("[data-lightbox-src]");

  if (modalLightbox && triggersGaleria.length > 0) {
    let ultimoElementoEnfocado = null;

    triggersGaleria.forEach((item) => {
      item.addEventListener("click", () => {
        ultimoElementoEnfocado = document.activeElement;
        imgLightbox.src = item.getAttribute("data-lightbox-src");
        imgLightbox.alt = item.getAttribute("data-lightbox-alt") || "";
        captionLightbox.textContent = item.getAttribute("data-lightbox-alt") || "";
        modalLightbox.classList.remove("hidden");
        btnCerrarLightbox.focus();
      });
    });

    const cerrarLightbox = () => {
      modalLightbox.classList.add("hidden");
      if (ultimoElementoEnfocado) ultimoElementoEnfocado.focus();
    };

    btnCerrarLightbox.addEventListener("click", cerrarLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalLightbox.classList.contains("hidden")) {
        cerrarLightbox();
      }
    });
  }
});