document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    // Dummy user (you can change this)
    let validEmail = "admin@gmail.com";
    let validPassword = "1234";

    if (email === validEmail && password === validPassword) {
        // Save login state
        localStorage.setItem("isLoggedIn", "true");

        alert("Login Successful ✅");

        // Redirect to booking page
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "Invalid email or password ❌";
    }
});