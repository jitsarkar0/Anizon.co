document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  const contactForm = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusEl) statusEl.textContent = "Sending...";

      // Simulate async submission
      await new Promise((r) => setTimeout(r, 700));

      if (statusEl) {
        statusEl.textContent = "Message sent! We'll reply shortly.";
      }

      // Reset the form after a short delay
      setTimeout(() => {
        contactForm.reset();
        if (statusEl) statusEl.textContent = "";
      }, 1200);
    });
  }
});