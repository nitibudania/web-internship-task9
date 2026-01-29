const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Email regex pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show error message
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group fail";
    formGroup.querySelector(".error").textContent = message;
}

// Show success state
function showSuccess(input) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group success";
    formGroup.querySelector(".error").textContent = "";
}

// Validate Name
function validateName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        return false;
    }
    showSuccess(nameInput);
    return true;
}

// Validate Email
function validateEmail() {
    if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Enter a valid email");
        return false;
    }
    showSuccess(emailInput);
    return true;
}

// Validate Password
function validatePassword() {
    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
        return false;
    }
    showSuccess(passwordInput);
    return true;
}

// Validate Confirm Password
function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        return false;
    }
    showSuccess(confirmPasswordInput);
    return true;
}

// Real-time validation
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);

// Submit validation
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form submission

    const isValid =
        validateName() &
        validateEmail() &
        validatePassword() &
        validateConfirmPassword();

    if (isValid) {
        alert("Registration successful!");
        form.reset();
    }
});
