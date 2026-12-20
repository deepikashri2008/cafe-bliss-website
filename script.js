const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    menuCards.forEach((card) => {
      const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const visitDate = document.getElementById("visitDate");

// Prevent selecting a date in the past.
visitDate.min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const guestName = document.getElementById("guestName").value.trim();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  formMessage.textContent = `Thank you, ${guestName}! Your demo reservation request has been recorded on this page.`;
  bookingForm.reset();
  visitDate.min = new Date().toISOString().split("T")[0];
});
