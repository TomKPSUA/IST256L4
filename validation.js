document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
    document.querySelectorAll("input").forEach(input => {
      input.style.borderColor = "";
    });

    // Username validation
    const username = document.getElementById("username");
    if (username.value.trim() === "") {
      showError(username, "Username is required");
      isValid = false;
    }

    // Email validation
    const email = document.getElementById("email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      showError(email, "Enter a valid email (e.g., joe@test.com)");
      isValid = false;
    }

    // Password validation
    const password = document.getElementById("password");
    if (password.value.trim() === "") {
      showError(password, "Password is required");
      isValid = false;
    }

    // Confirm password validation
    const confirmPassword = document.getElementById("confirmPassword");
    if (password.value !== confirmPassword.value) {
      showError(confirmPassword, "Passwords must match");
      isValid = false;
    }

    if (isValid) {
      form.submit();
    }
  });

  function showError(input, message) {
    input.style.borderColor = "red";
    let errorSpan = input.nextElementSibling;
    if (errorSpan && errorSpan.classList.contains("error")) {
      errorSpan.textContent = message;
    }
  }
});
