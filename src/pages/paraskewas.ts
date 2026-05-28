import "../styles/global.css";
import "./paraskewas.css";

document.addEventListener("DOMContentLoaded", () => {
  // Scroll Animation Revealer for timeline cards
  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    scrollObserver.observe(el);
  });
});
