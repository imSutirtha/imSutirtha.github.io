/**
 * ============================================================================
 * GITHUB QUOTE, COPY EMAIL CHIP & CONTACT FORM MODULE
 * ============================================================================
 * Features:
 *   - Rotating classic software engineering quote
 *   - One-click email copy chip
 *   - Custom Liquid-Glass validation (resets immediately on ANY keystroke)
 *   - Optional Formspree endpoint or clean pre-filled mailto draft fallback
 */

import { SITE_CONFIG } from "../config/site.config.js";

export function initContact() {
  const quotes = SITE_CONFIG.quotes;
  const picked = quotes[Math.floor(Math.random() * quotes.length)];
  const qEl = document.getElementById("devQuote");
  const aEl = document.getElementById("devQuoteAuthor");
  if (qEl && aEl && picked) {
    qEl.textContent = `“${picked.q}”`;
    aEl.textContent = `— ${picked.a}`;
  }

  document.getElementById("copyEmailChip")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
    } catch {
      // Clipboard fallback ignored cleanly on restricted contexts
    }
    const lbl = document.getElementById("copyEmailLabel");
    if (!lbl) return;
    lbl.textContent = `Copied ${SITE_CONFIG.email} ✓`;
    setTimeout(() => {
      lbl.textContent = `${SITE_CONFIG.email}`;
    }, 2400);
  });

    document.getElementById("copyPhoneChip")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.phone);
    } catch {
      // Clipboard fallback ignored cleanly on restricted contexts
    }
    const lbl = document.getElementById("copyPhoneLabel");
    if (!lbl) return;
    lbl.textContent = `Copied ${SITE_CONFIG.phone} ✓`;
    setTimeout(() => {
      lbl.textContent = `${SITE_CONFIG.phone}`;
    }, 2400);
  });

  const form = document.getElementById("contactForm");
  const cfStatus = document.getElementById("cfStatus");
  if (!form || !cfStatus) return;

  const fields = [
    {
      input: document.getElementById("cfName"),
      group: document.getElementById("fgName"),
      errEl: document.getElementById("errName"),
      validate: v => (v.trim().length >= 2 ? "" : "Please enter your full name.")
    },
    {
      input: document.getElementById("cfEmail"),
      group: document.getElementById("fgEmail"),
      errEl: document.getElementById("errEmail"),
      validate: v => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address so I can reply.")
    },
    {
      input: document.getElementById("cfPhone"),
      group: document.getElementById("fgPhone"),
      errEl: document.getElementById("errPhone"),
      validate: v => (!v.trim() || /^[\d\s+\-().]{7,}$/.test(v.trim()) ? "" : "Include at least 7 digits or leave blank.")
    },
    {
      input: document.getElementById("cfMsg"),
      group: document.getElementById("fgMsg"),
      errEl: document.getElementById("errMsg"),
      validate: v => (v.trim().length >= 10 ? "" : "Add a short note (10+ characters) about your inquiry.")
    }
  ];

  function setFieldValidation(item, msg) {
    item.group.classList.toggle("is-invalid", Boolean(msg));
    if (msg) {
      item.errEl.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>${msg}</span>`;
      item.errEl.classList.add("show");
    } else {
      item.errEl.textContent = "";
      item.errEl.classList.remove("show");
    }
  }

  // Clear warnings immediately as soon as the user types anything
  fields.forEach(item => {
    item.input?.addEventListener("input", () => {
      if (item.group.classList.contains("is-invalid")) {
        setFieldValidation(item, "");
      }
      const remaining = fields.filter(f => f.group.classList.contains("is-invalid")).length;
      if (remaining === 0 && cfStatus.classList.contains("is-err")) {
        cfStatus.textContent = "";
        cfStatus.className = "form-status-pill";
      } else if (remaining > 0 && cfStatus.classList.contains("is-err")) {
        cfStatus.textContent = remaining === 1 ? "Please complete the highlighted field." : `Please complete ${remaining} highlighted fields.`;
      }
    });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    let firstInvalid = null;
    let errCount = 0;

    fields.forEach(item => {
      item.group.classList.remove("is-invalid");
      void item.group.offsetWidth;
      const msg = item.validate(item.input.value);
      setFieldValidation(item, msg);
      if (msg) {
        errCount += 1;
        if (!firstInvalid) firstInvalid = item.input;
      }
    });

    if (firstInvalid) {
      cfStatus.className = "form-status-pill is-err";
      cfStatus.textContent = errCount === 1 ? "Please complete the highlighted field." : `Please complete ${errCount} highlighted fields.`;
      firstInvalid.focus();
      return;
    }

    const name = fields[0].input.value.trim();
    const email = fields[1].input.value.trim();
    const phone = fields[2].input.value.trim();
    const message = fields[3].input.value.trim();

    if (SITE_CONFIG.contactEndpoint) {
      cfStatus.className = "form-status-pill";
      cfStatus.textContent = "Sending message...";
      try {
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, phone, message })
        });
        if (res.ok) {
          form.reset();
          cfStatus.textContent = `Message sent. Thank you, ${name}!`;
          return;
        }
      } catch {
        // Fall through cleanly to mailto composer on network failure
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}\n\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    cfStatus.className = "form-status-pill";
    cfStatus.textContent = `Thank you, ${name}. Opening mail draft to ${SITE_CONFIG.email}.`;
  });
}
