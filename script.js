// Contact form message
function sendMessage() {
    let name = document.getElementById("name").value;

    alert("Thank you " + name + ", your message has been sent!");
}

//  login check
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let result = document.getElementById("loginResult");

    if (user === "admin" && pass === "1234") {
        result.innerHTML = "Login Successful ✅";
        result.style.color = "green";
    } else {
        result.innerHTML = "Invalid Username or Password ❌";
        result.style.color = "red";
    }
}