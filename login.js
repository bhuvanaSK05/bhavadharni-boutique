const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

function checkLoginForm() {
    if (email.value.trim() !== "" && password.value.trim() !== "") {
        loginBtn.disabled = false;
    } else {
        loginBtn.disabled = true;
    }
}

email.addEventListener("input", checkLoginForm);
password.addEventListener("input", checkLoginForm);

// Redirect on login
loginBtn.addEventListener("click", () => {
    if (!loginBtn.disabled) {
        window.location.href = "index.html"; // change to your home page
    }
});
