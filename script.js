script.js

// Splash screen
window.onload = function() {
    setTimeout(function() {
        let splash = document.getElementById("splash");
        splash.classList.add("hide");

        setTimeout(() => {
            splash.style.display = "none";
        }, 500);
    }, 2000);
};

// Logout
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}

// Form submit
document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        checkin: document.getElementById("checkin").value,
        checkout: document.getElementById("checkout").value,
        room: document.getElementById("room").value
    };

    localStorage.setItem("bookingData", JSON.stringify(data));
    window.location.href = "payment.html";
});