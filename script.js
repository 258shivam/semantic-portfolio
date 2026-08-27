document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const fields = {
    name: document.querySelector("#name"),
    email: document.querySelector("#email"),
    message: document.querySelector("#message")
  };

  const errors = {
    name: document.querySelector("#name-error"),
    email: document.querySelector("#email-error"),
    message: document.querySelector("#message-error")
  };

  const status = document.querySelector("#form-status");

  function clearErrors() {
    Object.values(errors).forEach((element) => { element.textContent = ""; });
    Object.values(fields).forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
    status.textContent = "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    let valid = true;

    if (!fields.name.value.trim()) {
      errors.name.textContent = "Please enter your name.";
      fields.name.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!fields.email.validity.valid || !fields.email.value.trim()) {
      errors.email.textContent = "Please enter a valid email address.";
      fields.email.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!fields.message.value.trim()) {
      errors.message.textContent = "Please enter a message.";
      fields.message.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.textContent = "Thank you! Your message has been prepared successfully. Connect this form to a server or form service when you publish the site.";
    form.reset();
  });
});
