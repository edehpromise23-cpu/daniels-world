/* ============================================
   DANIELS WORLD — SCRIPT
   ============================================ */

/* NAVBAR — adds "scrolled" class when page is scrolled
   so the transparent navbar gains a blurred dark bg */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* MOBILE MENU TOGGLE */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

/* Close mobile menu when a link is tapped */
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

/* SCROLL ANIMATIONS
   Cards and sections fade + slide up as they come into view.
   Uses IntersectionObserver — no library needed. */
const observerOptions = {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // stop watching once shown
    }
  });
}, observerOptions);

/* Apply fade-in to cards and section headings */
document.querySelectorAll(
  ".service-card, .package-card, .contact-card, .section-title, .section-eyebrow, .section-sub"
).forEach((el, i) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
  observer.observe(el);
});

/* When observer fires, add .visible which triggers the transition */
document.head.insertAdjacentHTML("beforeend", `
  <style>
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);
