document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const successBanner = document.getElementById("formSuccess");

  if (!form) {
    console.error("signupForm not found. Make sure the form id='signupForm' exists.");
    return;
  }

  const fields = {
    username: document.getElementById("username"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
  };

  // Sanity-check all inputs exist
  Object.entries(fields).forEach(([k, el]) => {
    if (!el) console.error(`Input #${k} not found. Check the element IDs.`);
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setValidity(input, isValid) {
    if (!input) return false;
    input.classList.remove("is-valid", "is-invalid");
    input.classList.add(isValid ? "is-valid" : "is-invalid");
    return isValid;
  }

  const nonEmpty = (v) => String(v || "").trim().length > 0;

  const validateUsername = () => setValidity(fields.username, nonEmpty(fields.username.value));
  const validateEmail = () => {
    const v = fields.email?.value?.trim() ?? "";
    return setValidity(fields.email, nonEmpty(v) && emailRegex.test(v));
  };
  const validatePassword = () => setValidity(fields.password, nonEmpty(fields.password.value));
  const validateConfirmPassword = () =>
    setValidity(
      fields.confirmPassword,
      nonEmpty(fields.confirmPassword.value) && fields.confirmPassword.value === fields.password.value
    );

  // Live validation
  fields.username?.addEventListener("input", validateUsername);
  fields.email?.addEventListener("input", validateEmail);
  fields.password?.addEventListener("input", () => {
    validatePassword();
    if (fields.confirmPassword?.value) validateConfirmPassword();
  });
  fields.confirmPassword?.addEventListener("input", validateConfirmPassword);

  // Submit handling
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const allValid = [
      validateUsername(),
      validateEmail(),
      validatePassword(),
      validateConfirmPassword(),
    ].every(Boolean);

    if (allValid) {
      successBanner?.classList.remove("d-none");
      console.log("Form is valid.");
    } else {
      successBanner?.classList.add("d-none");
      const firstInvalid =
        [fields.username, fields.email, fields.password, fields.confirmPassword]
          .find((el) => el && el.classList.contains("is-invalid")) || null;
      if (firstInvalid) firstInvalid.focus();
      console.warn("Form invalid. See highlighted fields.");
    }
  });

  console.log("validation.js loaded and ready.");
});
