// Shared interactions for all Work & Travel pages
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Keep the mobile navigation accessible after a user follows a link.
  document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.querySelector("#mainNav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // This is a front-end demo form only. Connect a backend or form service to receive messages.
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const feedback = form.querySelector(".form-feedback");
      const name = form.elements.name.value.trim();
      feedback.textContent = `Thanks, ${name}! Your message is ready. Connect this form to a backend to receive enquiries.`;
      form.reset();
    });
  }
});
