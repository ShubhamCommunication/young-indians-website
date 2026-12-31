document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG || {};
  const email = cfg.email || "info@youngindians.online";
  const phone = cfg.phone || "+91 6290863965";

  document.querySelectorAll('[data-bind="email"]').forEach(el => {
    el.textContent = email;
    if (el.tagName === "A") el.href = `mailto:${email}`;
  });

  document.querySelectorAll('[data-bind="phone-text"]').forEach(el => {
    el.textContent = phone;
  });

  document.querySelectorAll('[data-bind="phone-link"]').forEach(el => {
    const cleanTel = phone.replace(/[^+\d]/g, "");
    const hrefTel = cleanTel.startsWith("+") ? cleanTel : `+91${cleanTel}`;
    el.innerHTML = `<a href="tel:${hrefTel}">${phone}</a>`;
  });

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toggleBtn = document.getElementById("mobileToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const senderEmail = document.getElementById("senderEmail").value.trim();
      const senderPhone = document.getElementById("senderPhone").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${senderEmail}\nPhone: ${senderPhone || "Not provided"}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;

      const feedback = document.getElementById("formFeedback");
      if (feedback) {
        feedback.className = "form-feedback ok";
        feedback.textContent = `Thank you, ${name}. Your email client has been prepared to send your inquiry to ${email}.`;
      }
      this.reset();
    });
  }
});
