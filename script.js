// Find and control the shared mobile navigation.
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu";
    });
  });
}

// Switch the site between light and dark color themes.
const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
  });
}

// Validate the contact fields and show a confirmation without sending data.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = document.querySelector("#form-status");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();
    if (name.length < 2 || !contactForm.elements.email.validity.valid || message.length < 5) {
      status.textContent = "Please enter your name, a valid email, and a message of at least 5 characters.";
      status.classList.add("error");
      return;
    }
    status.textContent = `Thank you, ${name}! Your message is ready. This demo does not send or store it.`;
    status.classList.remove("error");
    contactForm.reset();
  });
}
