document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const successBanner = document.getElementById("formSuccess");

  const fields = {
    username: document.getElementById("username"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
  };

  // Minimal email rule: must include "@" and "."
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showInvalid(input, message) {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");

    // Put message into the paired .invalid-feedback (create if missing)
    let fb = input.nextElementSibling;
    if (!fb || !fb.classList?.contains("invalid-feedback")) {
      fb = document.createElement("div");
      fb.className = "invalid-feedback";
      input.after(fb);
    }
    if (message) fb.textContent = message;
  }

  function showValid(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.setAttribute("aria-invalid", "false");
  }

  const nonEmpty = (v) => String(v || "").trim().length > 0;

  function validateUsername() {
    const v = fields.username.value;
    if (!nonEmpty(v)) {
      showInvalid(fields.username, "Please enter a username.");
      return false;
    }
    showValid(fields.username);
    return true;
  }

  function validateEmail() {
    const v = fields.email.value.trim();
    if (!nonEmpty(v) || !emailRegex.test(v)) {
      showInvalid(fields.email, "Please enter a valid email (e.g., joe@test.com).");
      return false;
    }
    showValid(fields.email);
    return true;
  }

  function validatePassword() {
    const v = fields.password.value;
    if (!nonEmpty(v)) {
      showInvalid(fields.password, "Please enter a password.");
      return false;
    }
    showValid(fields.password);
    return true;
  }

  function validateConfirmPassword() {
    const p1 = fields.password.value;
    const p2 = fields.confirmPassword.value;
    if (!nonEmpty(p2) || p1 !== p2) {
      showInvalid(fields.confirmPassword, "Passwords must match.");
      return false;
    }
    showValid(fields.confirmPassword);
    return true;
  }

  // Validate on input for instant feedback
  fields.username.addEventListener("input", validateUsername);
  fields.email.addEventListener("input", validateEmail);
  fields.password.addEventListener("input", () => {
    validatePassword();
    if (fields.confirmPassword.value) validateConfirmPassword();
  });
  fields.confirmPassword.addEventListener("input", validateConfirmPassword);

  // Validate on submit (BLOCK submit if any invalid)
  form.addEventListener("submit", (e) => {
    const results = [
      validateUsername(),
      validateEmail(),
      validatePassword(),
      validateConfirmPassword(),
    ];
    const allValid = results.every(Boolean);

    if (!allValid) {
      e.preventDefault();
      e.stopPropagation();
      successBanner.classList.add("d-none");

      // focus first invalid
      const firstInvalid = [fields.username, fields.email, fields.password, fields.confirmPassword]
        .find((el) => el.classList.contains("is-invalid"));
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // If valid, show success (you can proceed with actual submit/POST here)
    e.preventDefault();
    successBanner.classList.remove("d-none");
  });
});
