// CONTACT FORM SUBMISSION
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
});

