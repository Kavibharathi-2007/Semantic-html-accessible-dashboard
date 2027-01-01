const form = document.querySelector("#contact-form");

if (form) {
  const inputs = form.querySelectorAll("input, textarea");

  const status = document.createElement("p");
  status.id = "form-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  form.appendChild(status);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    status.textContent = "";

    if (!form.checkValidity()) {
      status.textContent = "Please correct the highlighted fields.";

      form.reportValidity();

      const invalidField = form.querySelector(":invalid");
      if (invalidField) {
        invalidField.focus();
      }

      return;
    }

    status.textContent = "Form submitted successfully!";
    form.reset();
  });

  inputs.forEach(function (input) {
    input.addEventListener("input", function () {
      if (input.checkValidity()) {
        input.removeAttribute("aria-invalid");
      } else {
        input.setAttribute("aria-invalid", "true");
      }
    });
  });
}
