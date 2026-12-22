// ============================================================
// auth-pages.js — used on login.html and register.html
// Job: validate the form, call the API, save the token on login.
// ============================================================

const form = document.getElementById("auth-form");
const errorBox = document.getElementById("auth-error");
const infoBox = document.getElementById("auth-info");

// register.html has a "name" box, login.html does not. This tells me which page I am on.
const isRegister = document.getElementById("name") !== null;

// Same regex idea as the checkout form (Lecture 14)
const nameRegex = /^[A-Za-z ]{2,50}$/;
const emailRegex = /^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^.{8,}$/;

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("d-none");
}

const params = new URLSearchParams(window.location.search);

// After registering, I send the user to login.html?registered=1 and show a message
if (params.get("registered")) {
    infoBox.textContent = "Account created. Please log in.";
    infoBox.classList.remove("d-none");
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    errorBox.classList.add("d-none");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // ---- client-side checks (quick feedback) ----
    if (isRegister && !nameRegex.test(document.getElementById("name").value.trim())) {
        showError("Enter your name (letters only).");
        return;
    }
    if (!emailRegex.test(email)) {
        showError("Enter a valid email, e.g. name@example.com.");
        return;
    }
    if (isRegister && !passwordRegex.test(password)) {
        showError("Password must be at least 8 characters.");
        return;
    }

    // ---- build the request ----
    let url = "/api/auth/login";
    let data = { email: email, password: password };
    if (isRegister) {
        url = "/api/auth/register";
        data = { name: document.getElementById("name").value.trim(), email: email, password: password };
    }

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },   // tells the server the body is JSON
            body: JSON.stringify(data)
        });
        const result = await response.json();

        if (!response.ok) {
            showError(result.error);   // e.g. "Invalid email or password."
            return;
        }

        if (isRegister) {
            window.location.href = "login.html?registered=1";
        } else {
            saveLogin(result.data.token, result.data.user);   // from auth.js
            // "next" tells me where to go after login (e.g. back to the cart).
            // I only accept simple page names like cart.html, so nobody can redirect to another site.
            const next = params.get("next");
            if (next && /^[a-z-]+\.html$/.test(next)) {
                window.location.href = next;
            } else {
                window.location.href = "index.html";
            }
        }
    } catch (error) {
        console.error(error);
        showError("Could not reach the server.");
    }
});
