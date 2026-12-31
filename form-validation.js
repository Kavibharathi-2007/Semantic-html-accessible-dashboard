const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
    } else {
      event.preventDefault();
      alert("Form submitted successfully!");
    }
  });
}
