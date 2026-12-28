/* Contact and Get Involved forms.
   Messages go to Contact Form 7 on the WordPress site (form ID in config.js).
   If that cannot accept the message, nothing the visitor wrote is lost: we show
   a button that opens the same message in their email app. */
(function () {
  const { esc, icon } = window.IOCPR_UI;
  const ORG = window.IOCPR.ORG;

  /* A message the visitor can act on, as opposed to a technical failure. */
  class FormError extends Error {}

  async function submitCf7(data, formId) {
    const base = window.IOCPR.WP_BASE.replace(/\/$/, "");
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => fd.set(k, v));
    fd.set("_wpcf7", formId);
    fd.set("_wpcf7_version", "5.9");
    fd.set("_wpcf7_locale", "en_US");
    fd.set("_wpcf7_unit_tag", `wpcf7-f${formId}-o1`);
    fd.set("_wpcf7_container_post", "0");
    fd.set("_wpcf7_posted_data_hash", "");

    const res = await fetch(`${base}/contact-form-7/v1/contact-forms/${encodeURIComponent(formId)}/feedback`, {
      method: "POST",
      body: fd,
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout?.(20000),
    });
    const out = await res.json().catch(() => ({}));
    if (out.status === "mail_sent") return;
    if (out.status === "validation_failed") {
      throw new FormError((out.invalid_fields || []).map((f) => f.message).join(" ") || out.message);
    }
    throw new Error(out.message || `HTTP ${res.status}`);
  }

  /* Both forms are mapped onto the fields the WordPress form expects. */
  function collect(form) {
    const f = Object.fromEntries(new FormData(form));
    if (!f.role) return f;
    return {
      "your-name": f["your-name"],
      "your-email": f["your-email"],
      "your-subject": `Get involved: ${f.role}`,
      "your-message": f["your-message"] || `I would like to help: ${f.role}.`,
    };
  }

  const mailto = (d) =>
    `mailto:${ORG.email}?subject=${encodeURIComponent(d["your-subject"])}&body=${encodeURIComponent(
      `${d["your-message"] || ""}\n\n${d["your-name"]}\n${d["your-email"]}`.trim()
    )}`;

  document.querySelectorAll("form[data-form]").forEach((form) => {
    const status = form.querySelector(".form-status");
    const btn = form.querySelector("button[type=submit]");
    const label = btn.textContent;
    form.noValidate = true;

    const show = (type, html) => {
      status.hidden = false;
      status.className = `form-status ${type}`;
      status.innerHTML = html;
      status.focus({ preventScroll: true });
      status.scrollIntoView({ block: "center" });
    };

    const check = (input) => {
      const id = `${input.id}-error`;
      const old = document.getElementById(id);
      if (input.validity.valid) {
        old?.remove();
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
        return true;
      }
      const name = input.dataset.ask;
      const msg = input.validity.valueMissing ? `Please enter ${name}.` : "Please enter a valid email address, like name@example.com.";
      const el = old || document.createElement("p");
      el.id = id;
      el.className = "field__error";
      el.textContent = msg;
      if (!old) input.after(el);
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", id);
      return false;
    };
    const inputs = [...form.querySelectorAll("input:not([type=radio]), textarea")];
    inputs.forEach((input) => input.addEventListener("input", () => input.hasAttribute("aria-invalid") && check(input)));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = inputs.filter((input) => !check(input));
      if (bad.length) { bad[0].focus(); return; }

      const data = collect(form);
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        await submitCf7(data, form.dataset.cf7 || window.IOCPR.CF7.formId);
        show("ok", esc(form.dataset.success));
        form.reset();
      } catch (err) {
        if (err instanceof FormError) show("err", esc(err.message));
        else {
          console.warn("[form] not sent:", err?.message || err);
          show("err", `<b>Your message has not been sent yet.</b>
            Our online form is not responding. Everything you wrote is ready to go by email instead, to ${esc(ORG.email)}. You can also call us on ${esc(ORG.phones[0].label)}.
            <br /><a class="btn btn--primary" href="${esc(mailto(data))}">${icon("mail")} Send by email</a>`);
        }
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    });
  });

  /* Courses link here with ?subject= when registration uses the contact form. */
  const preset = new URLSearchParams(location.search).get("subject");
  if (preset) {
    const input = document.querySelector('form[data-form] [name="your-subject"]');
    if (input && !input.value) input.value = preset.slice(0, 180);
  }

  /* Get Involved: #volunteer, #partner and #fundraise pre-select that choice. */
  const pick = () => {
    const radio = document.querySelector(`input[name=role][data-path="${CSS.escape(location.hash.slice(1))}"]`);
    if (!radio) return;
    radio.checked = true;
    radio.form.scrollIntoView();
  };
  document.querySelectorAll("[data-path-link]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      history.replaceState(null, "", a.getAttribute("href"));
      pick();
      document.querySelector("form[data-form] input:not([type=radio])").focus({ preventScroll: true });
    })
  );
  window.addEventListener("hashchange", pick);
  pick();
})();
