const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const loginMsg = document.getElementById("loginMsg");

loginBtn.addEventListener("click", function() {
    if (password.value === "admin123") {
        loginMsg.textContent = "Logged in successfully!";
        loginMsg.className = "success";
    } else {
        loginMsg.textContent = "Invalid password";
        loginMsg.className = "error";
    }
});