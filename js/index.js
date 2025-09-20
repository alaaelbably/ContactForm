document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let isValid = true;

    if (name.length < 3) {
        document.getElementById("nameError").textContent =
            "Full Name must be at least 3 characters.";
        isValid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (subject.length < 3) {
        document.getElementById("subjectError").textContent =
            "Subject must be at least 3 characters.";
        isValid = false;
    }

    if (message.length < 10) {
        document.getElementById("messageError").textContent =
            "Message must be at least 10 characters.";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
    }
});
