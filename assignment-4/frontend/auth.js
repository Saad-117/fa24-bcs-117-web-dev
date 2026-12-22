// ============================================================
// auth.js — loaded on EVERY page (after cart.js)
// Job: remember the login token and show Login / Logout in the header.
// ============================================================

// After login the server gives me a TOKEN. I keep it in localStorage and send it
// with every request that needs a logged-in user (Lecture 25).
function getToken() {
    return localStorage.getItem("token");
}

function saveLogin(token, user) {
    localStorage.setItem("token", token);
    localStorage.setItem("userName", user.name);
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
}

// Header link: "Login" if nobody is logged in, "Logout (name)" if someone is
const authLink = document.getElementById("auth-link");

if (getToken()) {
    authLink.textContent = "Logout (" + localStorage.getItem("userName") + ")";
    authLink.setAttribute("href", "#");
    authLink.addEventListener("click", function (event) {
        event.preventDefault();             // do not follow the "#" link
        logout();
        window.location.href = "index.html";
    });
}
