// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation
const roleElement = document.getElementById("typed-role");
const roles = ["digital experiences", "responsive websites", "creative interfaces"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  roleElement.textContent = currentRole.substring(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 75);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1300);
  } else if (letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 35);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

// Reveal elements when they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Contact form: prepares an email in the visitor's default email app.
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();

  // Replace this address with your real email before publishing.
  const destination = "nanthakumarthamilarasan@gmail.com";
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email app should open with the message prepared.";
});
