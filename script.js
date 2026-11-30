const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile navigation menu
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

// Automatically display current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact form demonstration
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    document.getElementById("formMessage").textContent =
      "Please fill all the fields.";
    return;
  }

  document.getElementById("formMessage").textContent =
    "Thank you! Your demo form was submitted successfully.";

  contactForm.reset();
});
