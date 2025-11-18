const navLinks = document.querySelectorAll(".nav-link");
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-links");
const yearEl = document.getElementById("year");
const projectCards = document.querySelectorAll(".project-card");
const modal = document.getElementById("project-modal");
const modalImg = modal.querySelector(".modal-image");
const modalTitle = modal.querySelector(".modal-title");
const modalSummary = modal.querySelector(".modal-summary");
const modalStack = modal.querySelector(".modal-stack");
const modalClose = modal.querySelector(".modal-close");
// Update year in footer
yearEl.textContent = new Date().getFullYear();

// Mobile navigation toggle
navToggle.addEventListener("click", () => {
  navList.classList.toggle("open");
});

navLinks.forEach((link) =>
  link.addEventListener("click", () => navList.classList.remove("open"))
);

// Smooth scrolling active state
const sectionIds = ["home", "about", "experience", "projects", "contact"];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));
        activeLink?.classList.add("active");
      }
    });
  },
  { threshold: 0.6 }
);

sections.forEach((section) => observer.observe(section));

// Project modal interactions
const openModal = ({ title, summary, image, stack }) => {
  modalImg.src = image;
  modalImg.alt = title;
  modalTitle.textContent = title;
  modalSummary.textContent = summary;
  modalStack.textContent = stack;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const data = JSON.parse(card.dataset.project);
    const cardImg = card.querySelector("img");

    // Ensure the modal always shows the same image as the project card
    if (cardImg && cardImg.src) {
      data.image = cardImg.src;
    }

    openModal(data);
  });
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});


