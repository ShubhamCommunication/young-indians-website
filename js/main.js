document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG || {};

  const resolvedDomain =
    cfg.domain && cfg.domain !== "[ADD WEBSITE DOMAIN]"
      ? cfg.domain
      : (window.location.protocol.startsWith("http") && window.location.hostname
          ? window.location.hostname
          : "[ADD WEBSITE DOMAIN]");

  document.querySelectorAll('[data-bind="email"]').forEach(el => {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.href = `mailto:${cfg.email}`;
  });

  document.querySelectorAll('[data-bind="domain"]').forEach(el => {
    el.textContent = resolvedDomain;
  });

  document.querySelectorAll('[data-bind="phone-text"]').forEach(el => {
    el.textContent = cfg.phone;
  });

  document.querySelectorAll('[data-bind="phone-link"]').forEach(el => {
    if (!cfg.phone || cfg.phone === "[ADD BUSINESS PHONE NUMBER]") {
      el.textContent = cfg.phone || "[ADD BUSINESS PHONE NUMBER]";
    } else {
      const cleanTel = cfg.phone.replace(/[^+\d]/g, "");
      el.innerHTML = `<a href="tel:${cleanTel}">${cfg.phone}</a>`;
    }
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
      const email = document.getElementById("senderEmail").value.trim();
      const phone = document.getElementById("senderPhone").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

      const feedback = document.getElementById("formFeedback");
      if (feedback) {
        feedback.className = "form-feedback ok";
        feedback.textContent = `Thank you, ${name}. Your email client has been prepared to send your inquiry to ${cfg.email}.`;
      }
      this.reset();
    });
  }
});
