/* ============================================================================
   LUZBELA ILUMINAÇÃO — SCRIPT (script.js)
   ============================================================================
   Este arquivo controla o comportamento interativo do site: link do
   WhatsApp, menu mobile, destaque do menu conforme a rolagem, animações de
   entrada e o filtro de categorias do mostruário. É carregado por
   index.html, no final do <body>.
   ============================================================================ */

/* ============================================================================
   CONFIG — edite aqui o número de WhatsApp e a mensagem padrão
   ============================================================================ */
const WHATSAPP_NUMBER = "5562994125853"; // formato: 55 + DDD + número, sem espaços ou símbolos
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Luzbela Iluminação e gostaria de saber mais sobre os produtos do mostruário.";

const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
document.querySelectorAll(".js-whatsapp, .js-whatsapp-link").forEach(el => el.setAttribute("href", waLink));

/* Header: muda de aparência ao rolar */
const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* Menu mobile */
const burger = document.getElementById("burger");
const panel = document.getElementById("mobilePanel");
const scrim = document.getElementById("scrim");
function toggleMenu(open){
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  panel.classList.toggle("open", open);
  scrim.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => toggleMenu(!panel.classList.contains("open")));
scrim.addEventListener("click", () => toggleMenu(false));
document.querySelectorAll("[data-nav-mobile]").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

/* Fecha o menu mobile automaticamente se a tela crescer além do breakpoint
   (ex: girar o tablet, ou redimensionar a janela) — evita ficar com o
   scroll da página travado sem o menu estar visível */
window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && panel.classList.contains("open")) toggleMenu(false);
});

/* Fecha o menu mobile com a tecla Esc, por acessibilidade */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && panel.classList.contains("open")) toggleMenu(false);
});

/* Nav ativa conforme a seção visível */
const navLinks = document.querySelectorAll("[data-nav]");
const sections = ["sobre","mostruario","localizacao","pagamento"].map(id => document.getElementById(id));
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      navLinks.forEach(l => l.classList.remove("active"));
      const link = document.querySelector(`[data-nav][href="#${entry.target.id}"]`);
      if (link) link.classList.add("active");
    }
  });
}, { rootMargin: "-45% 0px -45% 0px" });
sections.forEach(s => s && navObserver.observe(s));

/* Revelar elementos ao rolar */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* Filtro do mostruário */
const filterButtons = document.querySelectorAll(".filter-btn");
const showcaseItems = document.querySelectorAll(".showcase-item");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    showcaseItems.forEach(item => {
      const match = filter === "todos" || item.dataset.category === filter;
      item.classList.toggle("hidden", !match);
    });
  });
});

/* Ano no rodapé */
document.getElementById("year").textContent = new Date().getFullYear();
