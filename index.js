// MOBILE NAVBAR

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("myTopnav");

menuBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");

  const isOpen = navbar.classList.contains("active");

  menuBtn.setAttribute("aria-expanded", isOpen);

  menuBtn.innerHTML = isOpen
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// CLOSE NAVBAR AFTER CLICKING LINK

const navLinks = document.querySelectorAll(".navbar-lists a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();

  const email = document.getElementById("email").value.trim();

  const phone = document.getElementById("phone").value.trim();

  const message = document.getElementById("message").value.trim();

  const status = document.getElementById("formStatus");

  if (!name || !email || !phone || !message) {
    status.textContent = "Please fill all fields.";

    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    status.textContent = "Please enter a valid 10-digit phone number.";

    return;
  }

  status.textContent = "Thank you " + name + "! Your form has been validated.";

  contactForm.reset();
});

// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

document
  .querySelectorAll(".info-card, .course-card, .event-card, .placement-box")
  .forEach(function (element) {
    element.classList.add("reveal");

    observer.observe(element);
  });
