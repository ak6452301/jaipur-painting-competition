// =====================
// MOBILE MENU TOGGLE
// =====================
const menuBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// =====================
// FORM VALIDATION
// =====================
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const successText = document.getElementById("successText");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get values
    const name = document.getElementById("fullName").value.trim();
    const age = document.getElementById("age").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const category = document.querySelector("input[name='category']:checked");

    // Validation
    if (name.length < 2) {
        alert("Please enter a valid name");
        return;
    }

    if (age < 5 || age > 100) {
        alert("Age must be between 5 and 100");
        return;
    }

    if (!validateEmail(email)) {
        alert("Enter a valid email");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number");
        return;
    }

    if (address.length < 10) {
        alert("Enter complete address");
        return;
    }

    if (!category) {
        alert("Please select a category");
        return;
    }

    // =====================
    // SUCCESS MESSAGE ONLY
    // =====================
    form.style.display = "none";
    successMessage.classList.remove("hidden");

    successText.innerText = `Thank you ${name}! Your registration is successful 🎉`;
});

// =====================
// EMAIL VALIDATION
// =====================
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// =====================
// RESET FORM FUNCTION
// =====================
function resetForm() {
    form.reset();
    form.style.display = "block";
    successMessage.classList.add("hidden");
}