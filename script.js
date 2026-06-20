// Password Input
const password = document.getElementById("password");

// Eye Button
const togglePassword = document.getElementById("togglePassword");

// Strength Text
const strengthText = document.getElementById("strengthText");

// Progress Bar
const progress = document.getElementById("progress");

// Requirement List
const length = document.getElementById("length");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const number = document.getElementById("number");
const special = document.getElementById("special");

// Toggle Password Visibility (Eye Button click listener)
togglePassword.addEventListener("click", () => {
    const type = password.getAttribute("type") === "password" ? "text" : "password";
    password.setAttribute("type", type);
    
    // Toggle Eye Icon
    const icon = togglePassword.querySelector("i");
    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
});

password.addEventListener("input", checkPassword);

function checkPassword() {
    const value = password.value;
    let score = 0;

    // Check Length
    if (value.length >= 8) {
        score++;
        length.classList.remove("invalid");
        length.classList.add("valid");
        length.querySelector(".icon").textContent = "✔";
    } else {
        length.classList.remove("valid");
        length.classList.add("invalid");
        length.querySelector(".icon").textContent = "✖";
    }

    // Check Uppercase
    if (/[A-Z]/.test(value)) {
        score++;
        uppercase.classList.remove("invalid");
        uppercase.classList.add("valid");
        uppercase.querySelector(".icon").textContent = "✔";
    } else {
        uppercase.classList.remove("valid");
        uppercase.classList.add("invalid");
        uppercase.querySelector(".icon").textContent = "✖";
    }

    // Check Lowercase
    if (/[a-z]/.test(value)) {
        score++;
        lowercase.classList.remove("invalid");
        lowercase.classList.add("valid");
        lowercase.querySelector(".icon").textContent = "✔";
    } else {
        lowercase.classList.remove("valid");
        lowercase.classList.add("invalid");
        lowercase.querySelector(".icon").textContent = "✖";
    }

    // Check Number
    if (/[0-9]/.test(value)) {
        score++;
        number.classList.remove("invalid");
        number.classList.add("valid");
        number.querySelector(".icon").textContent = "✔";
    } else {
        number.classList.remove("valid");
        number.classList.add("invalid");
        number.querySelector(".icon").textContent = "✖";
    }

    // Check Special Character
    if (/[^A-Za-z0-9]/.test(value)) {
        score++;
        special.classList.remove("invalid");
        special.classList.add("valid");
        special.querySelector(".icon").textContent = "✔";
    } else {
        special.classList.remove("valid");
        special.classList.add("invalid");
        special.querySelector(".icon").textContent = "✖";
    }

    // Text pop animation trigger
    strengthText.classList.remove("pop");
    void strengthText.offsetWidth; // DOM update force karne ke liye
    strengthText.classList.add("pop");

    // Update Strength Meter and Progress Bar Animate
    if (value.length === 0) {
        strengthText.textContent = "Weak";
        strengthText.style.color = "#ff3b30";
        progress.style.width = "0%";
        progress.style.backgroundColor = "#ff3b30";
    }
    else if (score <= 2) {
        strengthText.textContent = "Weak";
        strengthText.style.color = "#ff3b30";
        progress.style.width = "40%";
        progress.style.backgroundColor = "#ff3b30";
    }
    else if (score <= 4) {
        strengthText.textContent = "Medium";
        strengthText.style.color = "#ffb400";
        progress.style.width = "70%";
        progress.style.backgroundColor = "#ffb400";
    }
    else {
        strengthText.textContent = "Strong";
        strengthText.style.color = "#2ecc71";
        progress.style.width = "100%";
        progress.style.backgroundColor = "#2ecc71";
    }
}