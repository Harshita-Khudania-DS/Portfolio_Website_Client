const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");
const yearSpan = document.getElementById("year");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      nav.classList.remove("open");
    }
  });
}

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Animated counters in hero
const counterElements = document.querySelectorAll("[data-counter]");

function animateCounter(el) {
  const target = Number(el.getAttribute("data-counter")) || 0;
  const duration = 1400;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = value.toLocaleString() + "+";
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

if (counterElements.length) {
  counterElements.forEach(animateCounter);
}

const testimonials = [
  {
    quote:
      "Prashant gave me very practical and relevant use cases using Rovo and Jira automations to increase my effectiveness as a Scrum Master. I would recommend this course to anyone who uses Jira and is interested in using AI to boost their effectiveness.",
    name: "Codi Saad",
    role: "Scrum Master",
  },
  {
    quote:
      "The Agentic AI Session and Workshop was incredibly insightful. Prashant’s deep understanding and ability to simplify complex ideas made the session both educational and inspiring.",
    name: "Anuj Batta",
    role: "Leader · Agentic AI Workshop",
  },
  {
    quote:
      "The Generative and Agentic AI workshop was clearly put, well defined with great use cases that are relatable to today’s work environments. The hands‑on experience was an eye opener.",
    name: "Zuwee Ali",
    role: "Workshop Participant",
  },
  {
    quote:
      "I would like to sincerely thank Prashant for an exceptional Scrum Master Bootcamp. The training was highly practical with a clear focus on real‑world application and AI‑driven approaches.",
    name: "Vivek Sharma",
    role: "Scrum Master Bootcamp Participant",
  },
  {
    quote:
      "Attending the Generative AI & Agentic AI Workshop was an eye‑opening experience. I walked away with practical insights, real use cases, and a better understanding of how these technologies can transform the way we work.",
    name: "Manjunath Naik",
    role: "Workshop Participant",
  },
];

const quoteEl = document.getElementById("testimonial-quote");
const nameEl = document.getElementById("testimonial-name");
const roleEl = document.getElementById("testimonial-role");
const dotsContainer = document.getElementById("testimonial-dots");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

let currentTestimonial = 0;
let autoRotateId;

function renderDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = "";
  testimonials.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot-pill" + (idx === currentTestimonial ? " active" : "");
    dot.setAttribute("aria-label", `Go to testimonial ${idx + 1}`);
    dot.addEventListener("click", () => {
      currentTestimonial = idx;
      updateTestimonial();
      restartAutoRotate();
    });
    dotsContainer.appendChild(dot);
  });
}

function updateTestimonial() {
  if (!quoteEl || !nameEl || !roleEl) return;
  const t = testimonials[currentTestimonial];
  quoteEl.textContent = `“${t.quote}”`;
  nameEl.textContent = t.name;
  roleEl.textContent = t.role;
  renderDots();
}

function showNext(delta) {
  currentTestimonial = (currentTestimonial + delta + testimonials.length) % testimonials.length;
  updateTestimonial();
}

function restartAutoRotate() {
  if (autoRotateId) clearInterval(autoRotateId);
  autoRotateId = setInterval(() => showNext(1), 7000);
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    showNext(-1);
    restartAutoRotate();
  });

  nextBtn.addEventListener("click", () => {
    showNext(1);
    restartAutoRotate();
  });
}

if (quoteEl && nameEl && roleEl) {
  updateTestimonial();
  restartAutoRotate();
}

