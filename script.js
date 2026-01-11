// Backend URL
const API = "http://localhost:3000";

// Get elements
const form = document.getElementById("authForm");
const usernameGroup = document.getElementById("usernameGroup");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const serverError = document.getElementById("serverError");

const toggleLink = document.getElementById("toggleLink");
const toggleText = document.getElementById("toggleText");
const submitBtn = document.getElementById("submitBtn");

// Flag to know login or register
let isLogin = true;

/* Toggle between Login and Register */
toggleLink.onclick = () => {
    isLogin = !isLogin;
    usernameGroup.classList.toggle("hidden");
    submitBtn.textContent = isLogin ? "Login" : "Register";
    toggleText.textContent = isLogin ? "New user?" : "Already have an account?";
    toggleLink.textContent = isLogin ? "Register" : "Login";
    serverError.textContent = "";
};

/* Form submit */
form.onsubmit = async e => {
    e.preventDefault();

    const endpoint = isLogin ? "/login" : "/register";

    const data = isLogin
        ? { email: email.value, password: password.value }
        : { username: username.value, email: email.value, password: password.value };

    const res = await fetch(API + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const msg = await res.text();

    if (!res.ok) {
        serverError.textContent = msg;
        return;
    }

    // AFTER REGISTER → SWITCH TO LOGIN
    if (!isLogin) {
        alert("Registered successfully! Please login 🎧");
        toggleLink.click();   // auto switch to login
        return;
    }

    // AFTER LOGIN → REDIRECT TO PLAYER
    window.location.href = "player.html";
};
