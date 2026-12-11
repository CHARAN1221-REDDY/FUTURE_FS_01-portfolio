
/* =====================================
   CHARAN REDDY — PORTFOLIO INTERACTIONS
===================================== */

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// TYPING ANIMATION
const roles = [
  "Developer",
  "Python Programmer",
  "AI Enthusiast",
  "Problem Solver"
];

const typingText = document.getElementById("typingText");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1400);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 55 : 100);
}

typeEffect();

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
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

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// CURRENT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// MOUSE PARALLAX ON PROFILE
const heroVisual = document.querySelector(".hero-visual");

if (heroVisual && window.matchMedia("(hover: hover)").matches) {
  heroVisual.addEventListener("mousemove", event => {
    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left - rect.width / 2) / 30;
    const y = (event.clientY - rect.top - rect.height / 2) / 30;

    heroVisual.style.transform =
      `translate(${x}px, ${y}px)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    heroVisual.style.transform = "";
  });
}

// SMOOTH BACK TO TOP
document.querySelectorAll('a[href="#home"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
