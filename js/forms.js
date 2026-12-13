export function forms() {
  document.querySelectorAll("form").forEach((form) => {
    const out = form.querySelector("output");
    form.oninput = (e) => {
      out.textContent = "";
      e.target.setCustomValidity("");
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      for (const el of form.querySelectorAll("input,textarea")) {
        if (el.value.trim().length < Math.max(1, el.minLength)) {
          el.setCustomValidity(
            "Please enter at least " +
              Math.max(1, el.minLength) +
              " characters.",
          );
          el.reportValidity();
          return;
        }
      }
      out.textContent =
        (form.id === "inquiry" ? "Your message is complete." : "Valid email.") +
        " Demo only — nothing was sent or saved.";
    };
  });
}
