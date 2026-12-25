"use strict";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const backToTop = document.querySelector(".back-to-top");

function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("is-open", !isOpen);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function updateScrollUI() {
  const scrollY = window.scrollY;
  header?.classList.toggle("scrolled", scrollY > 20);
  backToTop?.classList.toggle("visible", scrollY > 500);

  let currentId = "home";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 150) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalTags = document.querySelector("#modal-tags");

const projectDetails = {
  study: {
    title: "AI Study Planner",
    description: "A conceptual academic planning project focused on organizing subjects, study tasks, examinations, schedules and academic progress. The implementation and complete technology stack should be confirmed before publishing source or live links.",
    tags: ["AI Concepts", "Web Technologies"]
  },
  banking: {
    title: "Digital Banking & Expense Analytics",
    description: "A project concept focused on understanding financial activity and managing expense information. Advanced features such as OCR, AI assistants and financial goals should only be listed after confirming them in the implementation.",
    tags: ["Software Project", "Analytics"]
  }
};

document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    const details = projectDetails[button.dataset.project];
    if (!details || !modal) return;
    modalTitle.textContent = details.title;
    modalDescription.textContent = details.description;
    modalTags.replaceChildren();
    details.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });
    modal.showModal();
  });
});

document.querySelector(".modal-close")?.addEventListener("click", () => modal?.close());
modal?.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`);
  const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
  window.location.href = `mailto:durgabalaji080@gmail.com?subject=${subject}&body=${body}`;
});

const resumeLink = document.querySelector(".resume-button");
resumeLink?.addEventListener("click", (event) => {
  event.preventDefault();
  const resumeNote = document.querySelector(".resume-note");
  fetch(resumeLink.getAttribute("href"), { method: "HEAD" })
    .then((response) => {
      if (response.ok) {
        resumeLink.removeAttribute("aria-disabled");
        window.location.href = resumeLink.getAttribute("href");
      } else if (resumeNote) {
        resumeNote.textContent = "Resume pending: add assets/Durga-Balaji-Resume.pdf to enable download.";
      }
    })
    .catch(() => {
      if (resumeNote) resumeNote.textContent = "Resume pending: add assets/Durga-Balaji-Resume.pdf to enable download.";
    });
});
