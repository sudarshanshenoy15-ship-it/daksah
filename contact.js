let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let subject = document.getElementById("subject").value.trim();

    let message = document.getElementById("message").value.trim();

    let successMessage = document.getElementById("successMessage");

    if(name === "" || email === "" || subject === "" || message === ""){

        successMessage.style.color = "red";

        successMessage.innerText = "Please fill all fields";

        return;
    }

    if(!email.includes("@") || !email.includes(".")){

        successMessage.style.color = "red";

        successMessage.innerText = "Enter a valid email address";

        return;
    }

    successMessage.style.color = "green";

    successMessage.innerText = "Message Sent Successfully";

    form.reset();

});