const TARIFAS_CONTACTO = {
  "Machu Picchu 2 días / 1 noche": 290,
  "Machu Picchu en el día (tren)": 235,
  "Camino corto con guía": 260,
  "Pisac, Ollantaytambo y Chinchero": 65,
  "Maras, Moray y salineras": 48,
  "Valle Sagrado 2 días": 140,
  "Montaña de colores (Vinicunca)": 55,
  "Laguna Humantay": 52,
  "Salkantay 4 días": 380,
  "City tour Cusco": 35,
  "Tour Sur del Cusco": 40,
  "Rafting en Cusipata": 60
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-cotizacion");
  if (!form) return;

  const estadoBox = document.getElementById("mensaje-estado");
  const selectTour = document.getElementById("tour");
  const inputAdultos = document.getElementById("adultos");
  const inputNinos = document.getElementById("ninos");
  const inputFecha = document.getElementById("fecha");

  // Elementos del resumen de tarifa en vivo
  const resumenBox = document.getElementById("resumen-tarifa-contacto");
  const resumenDetalle = document.getElementById("resumen-tarifa-detalle");
  const resumenUSD = document.getElementById("resumen-tarifa-usd");
  const resumenPEN = document.getElementById("resumen-tarifa-pen");

  // 1. Bloquear fechas anteriores a hoy en el calendario
  if (inputFecha) {
    const hoy = new Date().toISOString().split("T")[0];
    inputFecha.setAttribute("min", hoy);
  }

  // 2. Preseleccionar tour, adultos y niños si vienen desde catalogo.html
  const paramsURL = new URLSearchParams(window.location.search);
  const tourURL = paramsURL.get("tour");
  const adultosURL = paramsURL.get("adultos");
  const ninosURL = paramsURL.get("ninos");

  if (tourURL && selectTour) {
    selectTour.value = tourURL;
  }
  if (adultosURL && inputAdultos) {
    inputAdultos.value = Math.max(1, Math.min(20, parseInt(adultosURL, 10) || 1));
  }
  if (ninosURL && inputNinos) {
    inputNinos.value = Math.max(0, Math.min(20, parseInt(ninosURL, 10) || 0));
  }

  function actualizarResumenTarifa() {
    if (!resumenBox || !selectTour) return;
    const tourSeleccionado = selectTour.value;
    const precioBase = TARIFAS_CONTACTO[tourSeleccionado];

    if (!precioBase) {
      resumenBox.classList.add("hidden");
      return;
    }

    const adultos = Math.max(1, Math.min(20, parseInt(inputAdultos.value, 10) || 1));
    const ninos = Math.max(0, Math.min(20, parseInt(inputNinos.value, 10) || 0));
    const totalUSD = (precioBase * adultos) + (precioBase * 0.7 * ninos);
    const totalPEN = totalUSD * 3.75;

    resumenDetalle.textContent = `${tourSeleccionado} · ${adultos} adulto(s) y ${ninos} niño(s)`;
    resumenUSD.textContent = `USD ${totalUSD.toFixed(2)}`;
    resumenPEN.textContent = `Aprox. S/ ${totalPEN.toFixed(2)} (T.C. 3.75)`;
    resumenBox.classList.remove("hidden");
  }

  [selectTour, inputAdultos, inputNinos].forEach((el) => {
    if (el) {
      el.addEventListener("change", actualizarResumenTarifa);
      el.addEventListener("input", actualizarResumenTarifa);
    }
  });

  actualizarResumenTarifa();

  // 3. Validación nativa del formulario
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      estadoBox.className = "mt-4 p-4 rounded-lg bg-red-100 border-l-4 border-red-700 text-red-900 font-medium";
      estadoBox.textContent = "Por favor, completa correctamente los campos obligatorios marcados antes de enviar.";
      estadoBox.focus();
      return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const tour = selectTour.value;
    const adultos = inputAdultos.value;
    const ninos = inputNinos.value;

    estadoBox.className = "mt-4 p-4 rounded-lg bg-green-100 border-l-4 border-green-800 text-green-950 font-medium";
    estadoBox.textContent = `¡Gracias, ${nombre}! Hemos recibido tu solicitud de ejemplo para "${tour}" (${adultos} adulto(s) y ${ninos} niño(s)). Nuestro equipo ficticio en Cusco te responderá a la brevedad.`;
    estadoBox.focus();
    form.reset();
    actualizarResumenTarifa();
  });
});