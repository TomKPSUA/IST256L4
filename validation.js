(function () {
  const form = document.getElementById("signupForm");
  const successBanner = document.getElementById("formSuccess");

  const fields = {
    username: document.getElementById("username"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
  };

  // Simple email pattern (for user validation)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setValidity(input, isValid) {
    input.classList.remove("is-valid", "is-invalid");
    input.classList.add(isValid ? "is-valid" : "is-invalid");
  }

  function nonEmpty(value) {
    return String(value || "").trim().length > 0;
  }

  function validateUsername() {
    const ok = nonEmpty(fields.username.value);
    setValidity(fields.username, ok);
    return ok;
  }

  function validateEmail() {
    const value = fields.email.value.trim();
    const ok = nonEmpty(value) && emailRegex.test(value);
    setValidity(fields.email, ok);
    return ok;
  }

  function validatePassword() {
    const ok = nonEmpty(fields.password.value);
    setValidity(fields.password, ok);
    return ok;
  }

  function validateConfirmPassword() {
    const ok =
      nonEmpty(fields.confirmPassword.value) &&
      fields.confirmPassword.value === fields.password.value;
    setValidity(fields.confirmPassword, ok);
    return ok;
  }

  // Live validation
  fields.username.addEventListener("input", validateUsername);
  fields.email.addEventListener("input", validateEmail);
  fields.password.addEventListener("input", () => {
    validatePassword();
    if (fields.confirmPassword.value) validateConfirmPassword();
  });
  fields.confirmPassword.addEventListener("input", validateConfirmPassword);

  // On form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const allValid = [
      validateUsername(),
      validateEmail(),
      validatePassword(),
      validateConfirmPassword(),
    ].every(Boolean);

    if (allValid) {
      successBanner.classList.remove("d-none");
    } else {
      successBanner.classList.add("d-none");
      const firstInvalid = Object.values(fields).find((el) =>
        el.classList.contains("is-invalid")
      );
      if (firstInvalid) firstInvalid.focus();
    }
  });
})();
