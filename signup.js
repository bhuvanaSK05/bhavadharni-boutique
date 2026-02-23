// Select all input fields
const inputs = document.querySelectorAll(".form-section input");
const createBtn = document.getElementById("createAccountBtn");

// Function to check if all fields are filled
function checkForm() {
    let allFilled = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            allFilled = false;
        }
    });

    // Enable/Disable Button
    createBtn.disabled = !allFilled;

    // Optional: change button style when enabled
    if (allFilled) {
        createBtn.style.opacity = "1";
        createBtn.style.cursor = "pointer";
    } else {
        createBtn.style.opacity = "0.5";
        createBtn.style.cursor = "not-allowed";
    }
}

// Add input event listener for real-time checking
inputs.forEach(input => {
    input.addEventListener("input", checkForm);
});

// Redirect when button is clicked
createBtn.addEventListener("click", () => {
    if (!createBtn.disabled) {
        window.location.href = "login.html";
    }
});
