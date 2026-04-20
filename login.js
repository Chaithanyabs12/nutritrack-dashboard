function login() {
    if (username.value === "chai" && password.value === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        error.innerText = "Invalid login";
    }
}