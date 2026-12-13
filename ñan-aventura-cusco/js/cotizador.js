const TOURS_CUSCO = [
  {
    id: 1,
    nombre: "Machu Picchu 2 días / 1 noche",
    categoria: "Machu Picchu",
    duracion: "2 días",
    dificultad: "Baja",
    precioAdulto: 290,
    imagen: "img/machu-picchu-2d.webp",
    alt: "Ciudadela inca de Machu Picchu entre montañas verdes",
    salida: "07:30 a. m. (Recojo hotel)",
    altitud: "2,430 m s. n. m.",
    resumen: "Viaje panorámico en tren hacia Aguas Calientes con pernocte en hotel local y visita guiada al amanecer en la ciudadela inca de Machu Picchu.",
    incluye: ["Traslados Cusco – estación de tren – Cusco", "Tren turístico ida y vuelta", "1 noche de alojamiento en Aguas Calientes", "Bus Consettur subida/bajada y guía oficial"]
  },
  {
    id: 2,
    nombre: "Machu Picchu en el día (tren)",
    categoria: "Machu Picchu",
    duracion: "1 día",
    dificultad: "Baja",
    precioAdulto: 235,
    imagen: "img/machu-picchu-1d.webp",
    alt: "Vista panorámica de Machu Picchu con luz de la mañana",
    salida: "04:30 a. m.",
    altitud: "2,430 m s. n. m.",
    resumen: "Excursión de jornada completa diseñada para viajeros con poco tiempo que desean recorrer los sectores principales de Machu Picchu acompañados de un guía local.",
    incluye: ["Transporte turístico a Ollantaytambo", "Tickets de tren Expedition/Voyager", "Bus de ascenso a la ciudadela", "Guiado de 2.5 horas en grupo pequeño"]
  },
  {
    id: 3,
    nombre: "Camino corto con guía",
    categoria: "Machu Picchu",
    duracion: "1 día",
    dificultad: "Moderada",
    precioAdulto: 260,
    imagen: "img/camino-corto.webp",
    alt: "Sendero empedrado del Camino Inca hacia Inti Punku",
    salida: "04:00 a. m.",
    altitud: "2,720 m s. n. m. (Inti Punku)",
    resumen: "Caminata desde el km 104 pasando por el complejo arqueológico de Wiñay Wayna hasta llegar por la Puerta del Sol (Inti Punku) con vistas únicas.",
    incluye: ["Tren hasta el km 104 y retorno", "Box lunch energético en ruta", "Guía especialista en Camino Inca", "Asistencia y botiquín de primeros auxilios"]
  },
  {
    id: 4,
    nombre: "Pisac, Ollantaytambo y Chinchero",
    categoria: "Valle Sagrado",
    duracion: "1 día",
    dificultad: "Baja",
    precioAdulto: 65,
    imagen: "img/valle-sagrado-1d.webp",
    alt: "Andenes agrícolas y fortaleza inca en Ollantaytambo",
    salida: "07:45 a. m.",
    altitud: "3,762 m s. n. m. (Chinchero)",
    resumen: "Recorrido cultural por el parque arqueológico de Pisac, almuerzo buffet en Urubamba, fortaleza de Ollantaytambo y taller textil en Chinchero.",
    incluye: ["Movilidad turística panorámica", "Almuerzo buffet andino en Urubamba", "Guía bilingüe certificado", "Demostración de teñido natural en Chinchero"]
  },
  {
    id: 5,
    nombre: "Maras, Moray y salineras",
    categoria: "Valle Sagrado",
    duracion: "Medio día",
    dificultad: "Baja",
    precioAdulto: 48,
    imagen: "img/maras-moray.webp",
    alt: "Pozas escalonadas de sal en Maras, Cusco",
    salida: "08:30 a. m.",
    altitud: "3,500 m s. n. m.",
    resumen: "Visita al laboratorio agrícola circular de Moray y más de 3,000 pozas de sal artesanal explotadas desde tiempos preincas en Maras.",
    incluye: ["Transporte ida y vuelta desde Cusco", "Guía local especializado", "Degustación de sal rosada de Maras", "Retorno a las 2:30 p. m. al centro"]
  },
  {
    id: 6,
    nombre: "Valle Sagrado 2 días",
    categoria: "Valle Sagrado",
    duracion: "2 días",
    dificultad: "Baja",
    precioAdulto: 140,
    imagen: "img/valle-sagrado-2d.webp",
    alt: "Paisaje del río Urubamba y pueblos del Valle Sagrado",
    salida: "08:00 a. m.",
    altitud: "3,762 m s. n. m.",
    resumen: "Experiencia pausada por todo el Valle Sagrado incluyendo Maras, Moray, Pisac y Ollantaytambo con noche de descanso frente al río Vilcanota.",
    incluye: ["Transporte privado en grupo pequeño", "1 noche de hospedaje en Urubamba", "2 almuerzos tradicionales", "Guía cultural durante ambos días"]
  },
  {
    id: 7,
    nombre: "Montaña de colores (Vinicunca)",
    categoria: "Trekking",
    duracion: "1 día",
    dificultad: "Alta",
    precioAdulto: 55,
    imagen: "img/vinicunca.webp",
    alt: "Caminata hacia las laderas minerales de Vinicunca",
    salida: "04:30 a. m.",
    altitud: "5,036 m s. n. m.",
    resumen: "Ascenso por la cordillera del Vilcanota hasta el mirador de Vinicunca para observar sus franjas minerales naturales junto al nevado Ausangate.",
    incluye: ["Transporte desde Cusco", "Desayuno y almuerzo buffet en Cusipata", "Bastones de trekking y oxígeno de emergencia", "Guía de alta montaña"]
  },
  {
    id: 8,
    nombre: "Laguna Humantay",
    categoria: "Trekking",
    duracion: "1 día",
    dificultad: "Moderada",
    precioAdulto: 52,
    imagen: "img/humantay.webp",
    alt: "Aguas turquesas de la laguna Humantay al pie del nevado",
    salida: "04:45 a. m.",
    altitud: "4,200 m s. n. m.",
    resumen: "Caminata paisajística desde Soraypampa hasta la laguna glaciar Humantay, famosa por sus aguas turquesas al pie del nevado Salkantay.",
    incluye: ["Movilidad turística ida y vuelta", "Desayuno y almuerzo en Mollepata", "Bastones de apoyo", "Guía local y botiquín"]
  },
  {
    id: 9,
    nombre: "Salkantay 4 días",
    categoria: "Trekking",
    duracion: "4 días",
    dificultad: "Alta",
    precioAdulto: 380,
    imagen: "img/salkantay.webp",
    alt: "Sendero de alta montaña frente al nevado Salkantay",
    salida: "04:30 a. m.",
    altitud: "4,630 m s. n. m. (Abra Salkantay)",
    resumen: "Travesía de montaña que cruza desde glaciares andinos hasta la ceja de selva en Santa Teresa, culminando con la visita a Machu Picchu.",
    incluye: ["Domos/campamentos equipados (3 noches)", "Alimentación completa en ruta por cocinero", "Arrieros y equipo de carga", "Guiado completo y retorno en tren"]
  },
  {
    id: 10,
    nombre: "City tour Cusco",
    categoria: "Cusco y alrededores",
    duracion: "Medio día",
    dificultad: "Baja",
    precioAdulto: 35,
    imagen: "img/city-tour.webp",
    alt: "Muros megalíticos de Sacsayhuamán en Cusco",
    salida: "01:00 p. m.",
    altitud: "3,700 m s. n. m. (Tambomachay)",
    resumen: "Recorrido ideal para el primer día de aclimatación: Qorikancha, fortaleza de Sacsayhuamán, Q'enqo, Puka Pukara y fuentes de Tambomachay.",
    incluye: ["Bus turístico panorámico", "Guía oficial de turismo", "Asistencia personalizada en cada recinto", "Retorno cercano a Plaza de Armas"]
  },
  {
    id: 11,
    nombre: "Tour Sur del Cusco",
    categoria: "Cusco y alrededores",
    duracion: "Medio día",
    dificultad: "Baja",
    precioAdulto: 40,
    imagen: "img/valle-sur.webp",
    alt: "Complejo hidráulico inca de Tipón en el Valle Sur",
    salida: "08:30 a. m.",
    altitud: "3,560 m s. n. m.",
    resumen: "Descubre las fuentes ceremoniales de agua de Tipón, la ciudadela preinca de Pikillaqta y la capilla colonial de Andahuaylillas.",
    incluye: ["Transporte ida y vuelta", "Guía especialista en historia andina", "Parada gastronómica opcional en Saylla", "Grupo reducido"]
  },
  {
    id: 12,
    nombre: "Rafting en Cusipata",
    categoria: "Cusco y alrededores",
    duracion: "1 día",
    dificultad: "Moderada",
    precioAdulto: 60,
    imagen: "img/rafting-cusipata.webp",
    alt: "Balsa inflable navegando en el río Vilcanota en Cusipata",
    salida: "08:30 a. m.",
    altitud: "3,310 m s. n. m.",
    resumen: "Aventura segura en rápidos clase II y III del río Vilcanota en el tramo de Cusipata, ideal para principiantes y familias activas.",
    incluye: ["Equipo completo (traje neopreno, casco, chaleco)", "Instructores certificados y kayak de seguridad", "Almuerzo caliente tras la actividad", "Transporte desde Cusco"]
  }
];

const TIPO_CAMBIO_PEN = 3.75;

document.addEventListener("DOMContentLoaded", () => {
  const contenedorTours = document.getElementById("lista-tours");
  if (!contenedorTours) return;

  const inputBuscador = document.getElementById("buscador-tours");
  const selOrdenar = document.getElementById("ordenar-tours");
  const selMoneda = document.getElementById("selector-moneda");
  const selCategoria = document.getElementById("filtro-categoria");
  const selDuracion = document.getElementById("filtro-duracion");
  const selDificultad = document.getElementById("filtro-dificultad");
  const inputAdultos = document.getElementById("cotizador-adultos");
  const inputNinos = document.getElementById("cotizador-ninos");
  const contadorTexto = document.getElementById("contador-resultados");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");

  // Elementos del modal de itinerario
  const modalItinerario = document.getElementById("modal-itinerario");
  const btnCerrarModal = document.getElementById("modal-itinerario-cerrar");
  const modalCat = document.getElementById("modal-itinerario-cat");
  const modalTitulo = document.getElementById("modal-itinerario-titulo");
  const modalSalida = document.getElementById("modal-itinerario-salida");
  const modalAltitud = document.getElementById("modal-itinerario-altitud");
  const modalDesc = document.getElementById("modal-itinerario-desc");
  const modalIncluye = document.getElementById("modal-itinerario-incluye");
  const modalCotizar = document.getElementById("modal-itinerario-cotizar");

  // Leer categoría desde la URL si viene de index.html
  const paramsURL = new URLSearchParams(window.location.search);
  const categoriaURL = paramsURL.get("categoria");
  if (categoriaURL && selCategoria) {
    selCategoria.value = categoriaURL;
  }

  function formatearMonto(montoUSD, moneda) {
    if (moneda === "PEN") {
      return `S/ ${(montoUSD * TIPO_CAMBIO_PEN).toFixed(2)}`;
    }
    return `USD ${montoUSD.toFixed(2)}`;
  }

  function calcularTotalUSD(precioBase, adultos, ninos) {
    const subtotalAdultos = precioBase * adultos;
    const subtotalNinos = (precioBase * 0.7) * ninos;
    return subtotalAdultos + subtotalNinos;
  }

  function abrirModalItinerario(tourId) {
    const tour = TOURS_CUSCO.find((t) => t.id === tourId);
    if (!tour || !modalItinerario) return;

    const adultos = Math.max(1, Math.min(20, parseInt(inputAdultos.value, 10) || 1));
    const ninos = Math.max(0, Math.min(20, parseInt(inputNinos.value, 10) || 0));

    modalCat.textContent = `${tour.categoria} · ${tour.duracion}`;
    modalTitulo.textContent = tour.nombre;
    modalSalida.textContent = tour.salida;
    modalAltitud.textContent = tour.altitud;
    modalDesc.textContent = tour.resumen;
    modalIncluye.innerHTML = tour.incluye.map((item) => `<li>${item}</li>`).join("");
    modalCotizar.href = `contacto.html?tour=${encodeURIComponent(tour.nombre)}&adultos=${adultos}&ninos=${ninos}`;

    modalItinerario.classList.remove("hidden");
    btnCerrarModal.focus();
  }

  function cerrarModalItinerario() {
    if (modalItinerario) modalItinerario.classList.add("hidden");
  }

  if (btnCerrarModal) {
    btnCerrarModal.addEventListener("click", cerrarModalItinerario);
  }
  if (modalItinerario) {
    modalItinerario.addEventListener("click", (e) => {
      if (e.target === modalItinerario) cerrarModalItinerario();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalItinerario.classList.contains("hidden")) {
        cerrarModalItinerario();
      }
    });
  }

  function renderizarTours() {
    const textoBuscado = (inputBuscador?.value || "").trim().toLowerCase();
    const orden = selOrdenar?.value || "destacados";
    const moneda = selMoneda?.value || "USD";
    const cat = selCategoria.value;
    const dur = selDuracion.value;
    const dif = selDificultad.value;

    const adultos = Math.max(1, Math.min(20, parseInt(inputAdultos.value, 10) || 1));
    const ninos = Math.max(0, Math.min(20, parseInt(inputNinos.value, 10) || 0));

    let filtrados = TOURS_CUSCO.filter((tour) => {
      const coincideCat = !cat || tour.categoria === cat;
      const coincideDur = !dur || tour.duracion === dur;
      const coincideDif = !dif || tour.dificultad === dif;
      const coincideTexto = !textoBuscado ||
        tour.nombre.toLowerCase().includes(textoBuscado) ||
        tour.resumen.toLowerCase().includes(textoBuscado) ||
        tour.categoria.toLowerCase().includes(textoBuscado);
      return coincideCat && coincideDur && coincideDif && coincideTexto;
    });

    if (orden === "precio-asc") {
      filtrados = [...filtrados].sort((a, b) => a.precioAdulto - b.precioAdulto);
    } else if (orden === "precio-desc") {
      filtrados = [...filtrados].sort((a, b) => b.precioAdulto - a.precioAdulto);
    }

    contadorTexto.textContent = `Mostrando ${filtrados.length} de ${TOURS_CUSCO.length} tours disponibles`;

    if (filtrados.length === 0) {
      contenedorTours.innerHTML = `
        <div class="col-span-full bg-white p-8 rounded-2xl shadow text-center">
          <p class="text-lg font-bold text-andino mb-2">No encontramos tours con esa búsqueda.</p>
          <p class="text-sm text-gray-600">Prueba borrando el texto del buscador o cambiando la duración y dificultad.</p>
        </div>
      `;
      return;
    }

    contenedorTours.innerHTML = filtrados.map((tour) => {
      const totalUSD = calcularTotalUSD(tour.precioAdulto, adultos, ninos);
      const totalFormateado = formatearMonto(totalUSD, moneda);
      const baseFormateado = formatearMonto(tour.precioAdulto, moneda);
      const urlContacto = `contacto.html?tour=${encodeURIComponent(tour.nombre)}&adultos=${adultos}&ninos=${ninos}`;

      return `
        <article class="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-between border border-gray-200 card-elevada">
          <div>
            <img src="${tour.imagen}" alt="${tour.alt}" loading="lazy" class="w-full h-48 object-cover">
            <div class="p-5">
              <div class="flex flex-wrap gap-2 text-xs font-bold mb-2">
                <span class="px-2.5 py-1 rounded bg-[#1F5C3F] text-white">${tour.categoria}</span>
                <span class="px-2.5 py-1 rounded bg-[#E2A93B] text-gray-900">${tour.duracion}</span>
                <span class="px-2.5 py-1 rounded bg-gray-200 text-gray-800">Dificultad: ${tour.dificultad}</span>
              </div>
              <h3 class="text-xl font-bold text-andino mb-2">${tour.nombre}</h3>
              <p class="text-sm text-gray-700">Tarifa base adulto: <strong>${baseFormateado}</strong> · Niño: <strong>70 %</strong></p>
            </div>
          </div>
          <div class="p-5 bg-[#FAF4E8] border-t border-gray-200 space-y-3">
            <div>
              <p class="text-xs text-gray-600">Cotización para ${adultos} adulto(s) y ${ninos} niño(s):</p>
              <p class="text-2xl font-extrabold text-terracota">${totalFormateado}</p>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" data-ver-itinerario="${tour.id}"
                class="bg-white border border-[#1F5C3F] text-andino font-bold py-2.5 px-3 rounded-xl hover:bg-[#1F5C3F] hover:text-white transition text-xs sm:text-sm">
                Ver itinerario
              </button>
              <a href="${urlContacto}"
                class="text-center bg-terracota text-white font-bold py-2.5 px-3 rounded-xl shadow hover:opacity-95 transition text-xs sm:text-sm flex items-center justify-center">
                Cotizar →
              </a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Conectar botones "Ver itinerario"
    contenedorTours.querySelectorAll("[data-ver-itinerario]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-ver-itinerario"), 10);
        abrirModalItinerario(id);
      });
    });
  }

  [inputBuscador, selOrdenar, selMoneda, selCategoria, selDuracion, selDificultad, inputAdultos, inputNinos].forEach((el) => {
    if (el) {
      el.addEventListener("input", renderizarTours);
      el.addEventListener("change", renderizarTours);
    }
  });

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      if (inputBuscador) inputBuscador.value = "";
      if (selOrdenar) selOrdenar.value = "destacados";
      if (selMoneda) selMoneda.value = "USD";
      selCategoria.value = "";
      selDuracion.value = "";
      selDificultad.value = "";
      inputAdultos.value = 1;
      inputNinos.value = 0;
      window.history.replaceState({}, "", "catalogo.html");
      renderizarTours();
    });
  }

  renderizarTours();
});