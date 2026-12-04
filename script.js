
// ========================================
// MENU MOBILE
// ========================================

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

    menuButton.textContent = isOpen ? "×" : "☰";
  });

  // Fecha o menu ao clicar em um link
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      menuButton.textContent = "☰";
    });
  });
}


// ========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ========================================

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });

} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("visible");
  });
}


// ========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ========================================

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ========================================
// GALERIA COM CARDS INTERATIVOS
// ========================================

const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach((card) => {

  // Permite virar o card ao clicar ou tocar
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });

  // Permite virar usando Enter ou Espaço
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("flipped");
    }
  });

});
