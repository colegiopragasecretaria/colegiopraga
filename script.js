// =============================
// Carrusel
// =============================
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    showSlide(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    showSlide(currentIndex);
  });

  showSlide(currentIndex);
}

// =============================
// Inicializar galería (mostrar solo 3 cards)
// =============================
function initGallery(galleryId) {
  const gallery = document.getElementById(galleryId);
  if (!gallery) return;
  const cards = gallery.querySelectorAll(".card");
  cards.forEach((card, index) => {
    if (index >= 3) card.classList.add("hidden");
  });
}

initGallery("vidaEscolarGallery");
initGallery("noticiasGallery");

// =============================
// Botón "Ver más / Ver menos"
// =============================
function setupVerMas(btnId, galleryId) {
  const btn = document.getElementById(btnId);
  const gallery = document.getElementById(galleryId);
  if (!btn || !gallery) return;

  btn.addEventListener("click", () => {
    const hiddenCards = gallery.querySelectorAll(".card.hidden");
    if (hiddenCards.length > 0) {
      hiddenCards.forEach((card) => card.classList.remove("hidden"));
      btn.textContent = "Ver menos";
    } else {
      const cards = gallery.querySelectorAll(".card");
      cards.forEach((card, index) => {
        if (index >= 3) card.classList.add("hidden");
      });
      btn.textContent = "Ver más";
    }
  });
}

setupVerMas("verMasBtn", "vidaEscolarGallery");
setupVerMas("verMasNoticias", "noticiasGallery");

// =============================
// Modal de anuncio al cargar la página
// =============================
const modalAnuncio = document.getElementById("modalAnuncio");
const closeModalAnuncio = document.getElementById("closeModalAnuncio");

window.addEventListener("load", () => {
  if (modalAnuncio) modalAnuncio.classList.remove("hidden");
});

if (closeModalAnuncio) {
  closeModalAnuncio.addEventListener("click", () => {
    modalAnuncio.classList.add("hidden");
  });

  window.addEventListener("click", (event) => {
    if (event.target === modalAnuncio) modalAnuncio.classList.add("hidden");
  });
}




// =============================
// Modal para las cards
// =============================
const modalCard = document.getElementById("modalCard");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModalCard = document.getElementById("closeModalCard");

if (modalCard && closeModalCard) {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.querySelector("h3").textContent;
      const desc = card.querySelector("p").textContent;

      modalImg.src = img.src;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;

      modalCard.classList.remove("hidden");
    });
  });

  closeModalCard.addEventListener("click", () => {
    modalCard.classList.add("hidden");
  });

  window.addEventListener("click", (event) => {
    if (event.target === modalCard) modalCard.classList.add("hidden");
  });
}

// =============================
// Submenu Secciones
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const btnSecciones = document.getElementById("btnSecciones");
  const submenuSecciones = document.getElementById("submenuSecciones");

  btnSecciones.addEventListener("click", (e) => {
    e.preventDefault();
    submenuSecciones.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (
      !btnSecciones.contains(e.target) &&
      !submenuSecciones.contains(e.target)
    ) {
      submenuSecciones.classList.remove("show");
    }
  });
});

// =============================
// Navegación responsive y footer
// =============================
(function () {
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");

  if (burger) {
    burger.addEventListener("click", () => {
      if (menu.style.display === "flex") {
        menu.style.display = "";
        menu.style.flexDirection = "";
        menu.style.gap = "";
        menu.style.padding = "";
      } else {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.gap = ".5rem";
        menu.style.padding = "0 0 1rem 0";
      }
    });
  }

  // Año en footer
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
