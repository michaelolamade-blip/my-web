// 🌙 LIGHT / DARK MODE TOGGLE
const toggleButton = document.getElementById("theme-toggle");
const body = document.body;

toggleButton.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  toggleButton.textContent = body.classList.contains("light-mode") ? "☀️" : "🌙";
});

// ⌨️ TYPING ANIMATION
const typingElement = document.getElementById("typing");
const typingTexts = [
  "Hi, I’m Olamade Michael.",
  "A Virtual Assistant.",
  "A Tech Enthusiast.",
  "A Web Developer in progress."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentText = typingTexts[textIndex];
  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex--);
  } else {
    typingElement.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(type, 1500); // pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    setTimeout(type, 300); // small pause before next text
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}

document.addEventListener("DOMContentLoaded", type);

// 🧭 SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
// 🌈 SCROLL ANIMATION (fade-in effect)
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-section");
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => {
  section.classList.add("hidden-section");
  observer.observe(section);
});
