document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Año del copyright ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function cerrarMenu() {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  }

  navToggle.addEventListener("click", () => {
    const abierto = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(abierto));
    navToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrarMenu));

  /* ---------- Galería: filtros ---------- */
  const etiquetas = {
    electricidad: "Electricidad",
    fontaneria: "Fontanería",
    soldadura: "Soldadura",
    construccion: "Construcción",
    techos: "Techos",
    closets: "Closets",
    cocinetas: "Cocinetas",
    consultoria: "Consultoría"
  };

  const contFiltros = document.getElementById("galeriaFiltros");
  const items = document.querySelectorAll(".galeria-item");

  // Solo se crean botones para las categorías que tienen fotos
  const presentes = new Set([...items].map(i => i.dataset.categoria));
  const categorias = ["todos", ...Object.keys(etiquetas).filter(c => presentes.has(c))];

  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filtro-btn" + (cat === "todos" ? " active" : "");
    btn.dataset.filtro = cat;
    btn.textContent = cat === "todos" ? "Todos" : etiquetas[cat];
    contFiltros.appendChild(btn);
  });

  contFiltros.addEventListener("click", e => {
    const btn = e.target.closest(".filtro-btn");
    if (!btn) return;

    contFiltros.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filtro = btn.dataset.filtro;
    items.forEach(item => {
      const visible = filtro === "todos" || item.dataset.categoria === filtro;
      item.classList.toggle("oculto", !visible);
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  function abrirLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Foto ampliada";
    lightbox.classList.add("active");
  }

  function cerrarLightbox() {
    lightbox.classList.remove("active");
    lightboxImg.src = "";
  }

  items.forEach(item => {
    const img = item.querySelector("img");
    const abrir = () => abrirLightbox(img.src, img.alt);
    item.addEventListener("click", abrir);
    item.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrir();
      }
    });
  });

  lightbox.addEventListener("click", cerrarLightbox);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      cerrarLightbox();
      cerrarMenu();
    }
  });
});
