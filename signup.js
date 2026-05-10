let form = document.getElementById("signupForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (password !== confirmPassword) {

        message.style.color = "red";

        message.innerText =
            "Passwords do not match";
    } else {

        message.style.color = "green";

        message.innerText =
            "Signup Successful";
        window.location.href = "home.html";
    }

});